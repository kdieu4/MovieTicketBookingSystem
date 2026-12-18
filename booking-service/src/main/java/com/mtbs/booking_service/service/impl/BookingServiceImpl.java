
package com.mtbs.booking_service.service.impl;

import com.mtbs.booking_service.client.MovieServiceClient;
import com.mtbs.booking_service.client.MovieSeatClaimClient;
import com.mtbs.booking_service.client.UserServiceClient;
import com.mtbs.booking_service.domain.dto.request.CreateBookingRequest;
import com.mtbs.booking_service.domain.dto.response.BookingResponse;
import com.mtbs.booking_service.domain.dto.response.PageResponse;
import com.mtbs.booking_service.domain.dto.response.SeatResponse;
import com.mtbs.booking_service.domain.dto.response.ShowtimeResponse;
import com.mtbs.booking_service.domain.entity.Booking;
import com.mtbs.booking_service.domain.entity.BookingSeat;
import com.mtbs.booking_service.domain.entity.BookingStatus;
import com.mtbs.booking_service.exception.BookingNotFoundException;
import com.mtbs.booking_service.exception.InvalidSeatException;
import com.mtbs.booking_service.messaging.BookingCreatedEvent;
import com.mtbs.booking_service.messaging.BookingEventProducer;
import com.mtbs.booking_service.repository.BookingRepository;
import com.mtbs.booking_service.repository.BookingSeatRepository;
import com.mtbs.booking_service.service.BookingService;

import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {

        /** So booking moi trang khi client khong truyen size. */
        private static final int DEFAULT_PAGE_SIZE = 10;
        private static final int MAX_PAGE_SIZE = 50;
        /** Vé mới nhất trước, giữ đúng thứ tự danh sách cũ. */
        private static final Sort NEWEST_FIRST = Sort.by(Sort.Direction.DESC, "bookingId");


        private final UserServiceClient userServiceClient;
        private final MovieServiceClient movieServiceClient;
        private final BookingRepository bookingRepository;
        private final BookingSeatRepository bookingSeatRepository;
        private final BookingEventProducer bookingEventProducer;
        private final MovieSeatClaimClient seatClaimClient;

        @Override
        @Transactional
        public BookingResponse createBooking(CreateBookingRequest request, Long authUserId) {

                var userProfile = userServiceClient.getUserByAuthUserId(authUserId);

                Long profileUserId = userProfile.getId();

                var existing = bookingRepository.findByClientRequestId(request.getRequestId());

                if (existing.isPresent()) {
                        if (!profileUserId.equals(existing.get().getUserId())) {
                                throw new ResponseStatusException(HttpStatus.CONFLICT,
                                                "requestId đã được sử dụng bởi người dùng khác");
                        }
                        return convertToResponse(existing.get());
                }

                List<Long> seatIds = request.getSeatIds();

                if (seatIds == null || seatIds.isEmpty() || seatIds.stream().distinct().count() != seatIds.size()) {
                        throw new InvalidSeatException("Danh sách ghế không hợp lệ");
                }

                var showtime = movieServiceClient.getShowtimeById(request.getShowtimeId());

                if (showtime == null || showtime.getRoomId() == null) {
                        throw new InvalidSeatException("Suất chiếu không hợp lệ");
                }

                Booking booking = new Booking();

                booking.setBookingCode(
                                "BK-" + UUID.randomUUID()
                                                .toString()
                                                .substring(0, 8)
                                                .toUpperCase());

                booking.setClientRequestId(request.getRequestId());
                booking.setUserId(profileUserId);
                booking.setShowtimeId(request.getShowtimeId());

                BigDecimal provisionalAmount = showtime.getBasePrice().multiply(BigDecimal.valueOf(seatIds.size()));

                booking.setAmount(provisionalAmount.doubleValue());
                booking.setStatus(BookingStatus.PENDING);

                Booking savedBooking = bookingRepository.saveAndFlush(booking);

                boolean claimed = false;

                try {
                        var claim = seatClaimClient.claimSeats(
                                        request.getShowtimeId(),
                                        savedBooking.getBookingId(),
                                        request.getSessionId(),
                                        seatIds);

                        if (claim == null
                                        || claim.amount() == null
                                        || claim.seatIds() == null
                                        || claim.seatIds().size() != seatIds.size()) {
                                throw new InvalidSeatException(
                                                "Movie Service không xác nhận đủ ghế");
                        }

                        claimed = true;

                        savedBooking.setAmount(claim.amount().doubleValue());
                        savedBooking.setPaymentExpiresAt(claim.holdUntil());

                        List<BookingSeat> bookingSeats = seatIds.stream()
                                        .map(seatId -> {
                                                BookingSeat item = new BookingSeat();
                                                item.setBooking(savedBooking);
                                                item.setShowtimeSeatId(seatId);
                                                item.setPrice(showtime.getBasePrice());
                                                return item;
                                        })
                                        .toList();

                        bookingSeatRepository.saveAll(bookingSeats);
                        bookingRepository.saveAndFlush(savedBooking);

                        BookingCreatedEvent event = new BookingCreatedEvent();

                        event.setBookingId(savedBooking.getBookingId());
                        event.setUserId(savedBooking.getUserId());
                        event.setShowtimeId(savedBooking.getShowtimeId());
                        event.setSeatIds(seatIds);
                        event.setAmount(savedBooking.getAmount());
                        event.setStatus(savedBooking.getStatus().name());

                        bookingEventProducer.publishBookingCreated(event);

                        return convertToResponse(savedBooking);

                } catch (RuntimeException exception) {

                        if (claimed) {
                                try {
                                        seatClaimClient.releaseClaim(
                                                        request.getShowtimeId(),
                                                        savedBooking.getBookingId(),
                                                        seatIds);
                                } catch (Exception compensationError) {
                                        exception.addSuppressed(compensationError);
                                }
                        }

                        throw exception;
                }

        }

        @Override
        @Transactional(readOnly = true)
        public List<BookingResponse> getAllBookings(Long authUserId, boolean admin) {

                List<Booking> bookings;

                if (admin) {
                        bookings = bookingRepository.findAll();
                } else {
                        // User Service loi thi van doc duoc booking cu theo id auth.
                        Long profileId = resolveProfileId(authUserId);
                        bookings = findBookingsForUser(
                                        profileId != null ? profileId : authUserId,
                                        authUserId);
                }

                List<BookingResponse> responses = new ArrayList<>();

                for (Booking booking : bookings) {
                        responses.add(convertToResponse(booking));
                }

                return responses;
        }

        @Override
        @Transactional(readOnly = true)
        public PageResponse<BookingResponse> getBookingsPaged(Long authUserId, boolean admin, int page, int size) {

                PageRequest pageRequest = pageRequest(page, size);

                Page<Booking> bookings;

                if (admin) {
                        bookings = bookingRepository.findAll(pageRequest);
                } else {
                        // User Service loi thi van doc duoc booking cu theo id auth.
                        Long profileId = resolveProfileId(authUserId);
                        bookings = bookingRepository.findByUserIdIn(
                                        distinctOwnerIds(profileId != null ? profileId : authUserId, authUserId),
                                        pageRequest);
                }

                return PageResponse.from(bookings, this::convertToResponse);
        }

        @Override
        @Transactional(readOnly = true)
        public List<BookingResponse> getBookingsByUser(Long userId, Long authUserId, boolean admin) {

                if (admin) {
                        return bookingRepository.findByUserIdOrderByBookingIdDesc(userId)
                                        .stream()
                                        .map(this::convertToResponse)
                                        .collect(Collectors.toList());
                }

                Long profileId = resolveProfileId(authUserId);

                boolean owner = authUserId.equals(userId)
                                || (profileId != null && profileId.equals(userId));

                if (!owner) {
                        throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                                        "Không có quyền xem booking của người dùng khác");
                }

                // Booking cũ lưu userId theo id tài khoản auth, booking mới theo id hồ sơ.
                return findBookingsForUser(userId, authUserId)
                                .stream()
                                .map(this::convertToResponse)
                                .collect(Collectors.toList());
        }

        @Override
        @Transactional(readOnly = true)
        public PageResponse<BookingResponse> getBookingsByUserPaged(Long userId, Long authUserId, boolean admin,
                        int page, int size) {

                PageRequest pageRequest = pageRequest(page, size);

                if (admin) {
                        return PageResponse.from(
                                        bookingRepository.findByUserId(userId, pageRequest),
                                        this::convertToResponse);
                }

                Long profileId = resolveProfileId(authUserId);

                boolean owner = authUserId.equals(userId)
                                || (profileId != null && profileId.equals(userId));

                if (!owner) {
                        throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                                        "Không có quyền xem booking của người dùng khác");
                }

                return PageResponse.from(
                                bookingRepository.findByUserIdIn(
                                                distinctOwnerIds(userId, authUserId), pageRequest),
                                this::convertToResponse);
        }

        /** Hai id có thể trùng nhau (hồ sơ trùng tài khoản auth) nên phải loại trùng. */
        private static List<Long> distinctOwnerIds(Long profileId, Long authUserId) {
                if (profileId == null || profileId.equals(authUserId)) {
                        return List.of(authUserId);
                }
                return List.of(profileId, authUserId);
        }

        private static PageRequest pageRequest(int page, int size) {
                int safePage = Math.max(page, 0);
                int safeSize = size <= 0 ? DEFAULT_PAGE_SIZE : Math.min(size, MAX_PAGE_SIZE);
                return PageRequest.of(safePage, safeSize, NEWEST_FIRST);
        }

        @Override
        @Transactional(readOnly = true)
        public BookingResponse getBookingById(Long id, Long authUserId, boolean admin) {

                return convertToResponse(requireOwnedBooking(id, authUserId, admin));
        }

        @Override
        @Transactional
        public BookingResponse updateBooking(
                        Long id,
                        CreateBookingRequest request,
                        Long authUserId,
                        boolean admin) {

                Booking booking = requireOwnedBooking(id, authUserId, admin);

                if (!admin && booking.getStatus() != BookingStatus.PENDING) {
                        throw new ResponseStatusException(HttpStatus.CONFLICT,
                                        "Chỉ có thể thay đổi booking đang chờ thanh toán");
                }

                // Người dùng thường không được đổi chủ booking sang tài khoản khác.
                Long targetUserId = booking.getUserId();
                if (admin) {
                        targetUserId = userServiceClient.getUserByAuthUserId(request.getUserId()).getId();
                }

                // Lấy Showtime mới
                ShowtimeResponse showtime = movieServiceClient.getShowtimeById(
                                request.getShowtimeId());

                // Lấy danh sách ghế cũ của booking
                List<BookingSeat> oldBookingSeats = getBookingSeats(id);

                Set<Long> oldSeatIds = oldBookingSeats.stream()
                                .map(BookingSeat::getShowtimeSeatId)
                                .collect(Collectors.toSet());

                // Kiểm tra danh sách ghế mới
                List<SeatResponse> selectedSeats = validateSeats(request, showtime, oldSeatIds);

                // Xóa chi tiết ghế cũ
                bookingSeatRepository.deleteAll(oldBookingSeats);

                // Cập nhật thông tin booking
                BigDecimal totalAmount = showtime.getBasePrice()
                                .multiply(BigDecimal.valueOf(selectedSeats.size()));

                booking.setUserId(targetUserId);
                booking.setShowtimeId(request.getShowtimeId());
                booking.setAmount(totalAmount.doubleValue());

                Booking updatedBooking = bookingRepository.save(booking);

                // Lưu lại các ghế mới
                saveBookingSeats(updatedBooking, selectedSeats, showtime);

                return convertToResponse(updatedBooking);
        }

        @Override
        @Transactional
        public void deleteBooking(Long id, Long authUserId, boolean admin) {

                Booking booking = requireOwnedBooking(id, authUserId, admin);

                if (!admin && booking.getStatus() != BookingStatus.PENDING) {
                        throw new ResponseStatusException(HttpStatus.CONFLICT,
                                        "Chỉ có thể hủy booking đang chờ thanh toán");
                }

                // Xóa các ghế thuộc booking trước
                List<BookingSeat> bookingSeats = getBookingSeats(id);

                // Nhả ghế đang giữ bên Movie Service để người dùng chọn lại ngay
                if (!bookingSeats.isEmpty()) {
                        seatClaimClient.releaseClaim(
                                        booking.getShowtimeId(),
                                        booking.getBookingId(),
                                        bookingSeats.stream()
                                                        .map(BookingSeat::getShowtimeSeatId)
                                                        .toList());
                }

                bookingSeatRepository.deleteAll(bookingSeats);

                // Sau đó xóa booking
                bookingRepository.delete(booking);
        }

        private Long requireProfileId(Long authUserId) {

                Long profileId = resolveProfileId(authUserId);

                if (profileId == null) {
                        throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                                        "Không xác định được hồ sơ người dùng");
                }

                return profileId;
        }

        /**
         * Tra id hồ sơ từ id tài khoản auth; trả null khi User Service không
         * phản hồi để các kiểm tra sở hữu vẫn so được với booking cũ.
         */
        private Long resolveProfileId(Long authUserId) {

                if (authUserId == null) {
                        return null;
                }

                try {
                        var profile = userServiceClient.getUserByAuthUserId(authUserId);
                        return profile == null ? null : profile.getId();
                } catch (RuntimeException ex) {
                        return null;
                }
        }

        /** Gộp booking theo cả id hồ sơ và id tài khoản auth (dữ liệu cũ). */
        private List<Booking> findBookingsForUser(Long profileId, Long authUserId) {

                List<Booking> merged = new ArrayList<>(
                                bookingRepository.findByUserIdOrderByBookingIdDesc(profileId));

                if (!profileId.equals(authUserId)) {
                        Set<Long> seen = merged.stream()
                                        .map(Booking::getBookingId)
                                        .collect(Collectors.toSet());

                        bookingRepository.findByUserIdOrderByBookingIdDesc(authUserId).stream()
                                        .filter(booking -> seen.add(booking.getBookingId()))
                                        .forEach(merged::add);
                }

                merged.sort((left, right) -> Long.compare(
                                right.getBookingId(), left.getBookingId()));

                return merged;
        }

        private Booking requireOwnedBooking(Long id, Long authUserId, boolean admin) {

                Booking booking = bookingRepository.findById(id)
                                .orElseThrow(() -> new BookingNotFoundException(id));

                if (admin) {
                        return booking;
                }

                Long profileId = resolveProfileId(authUserId);

                boolean owner = booking.getUserId() != null
                                && (booking.getUserId().equals(authUserId)
                                                || booking.getUserId().equals(profileId));

                if (!owner) {
                        throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                                        "Không có quyền truy cập booking của người dùng khác");
                }

                return booking;
        }

        private List<SeatResponse> validateSeats(
                        CreateBookingRequest request,
                        ShowtimeResponse showtime,
                        Set<Long> currentBookingSeatIds) {

                List<Long> seatIds = request.getSeatIds();

                if (showtime == null || showtime.getRoomId() == null) {
                        throw new InvalidSeatException("Suất chiếu không hợp lệ");
                }

                if (seatIds == null || seatIds.isEmpty()
                                || seatIds.stream().anyMatch(id -> id == null || id <= 0)) {
                        throw new InvalidSeatException("Danh sách ghế không hợp lệ");
                }

                if (new HashSet<>(seatIds).size() != seatIds.size()) {
                        throw new InvalidSeatException("Danh sách ghế bị trùng");
                }

                List<SeatResponse> availableSeats = movieServiceClient.getSeatsByShowtime(request.getShowtimeId());

                if (availableSeats == null) {
                        throw new InvalidSeatException("Không thể lấy danh sách ghế");
                }

                return seatIds.stream()
                                .map(id -> availableSeats.stream()
                                                .filter(seat -> id.equals(seat.getId()))
                                                .findFirst()
                                                .orElseThrow(() -> new InvalidSeatException("Ghế không hợp lệ: " + id)))
                                .toList();
        }

        private void saveBookingSeats(
                        Booking booking,
                        List<SeatResponse> selectedSeats,
                        ShowtimeResponse showtime) {

                List<BookingSeat> bookingSeats = new ArrayList<>();

                for (SeatResponse selectedSeat : selectedSeats) {

                        BookingSeat bookingSeat = new BookingSeat();

                        bookingSeat.setBooking(booking);
                        bookingSeat.setShowtimeSeatId(selectedSeat.getId());
                        bookingSeat.setPrice(showtime.getBasePrice());

                        bookingSeats.add(bookingSeat);
                }

                bookingSeatRepository.saveAll(bookingSeats);
        }

        private List<BookingSeat> getBookingSeats(Long bookingId) {
                return bookingSeatRepository.findByBooking_BookingId(bookingId);
        }

        private BookingResponse convertToResponse(Booking booking) {

                BookingResponse response = new BookingResponse();

                response.setBookingId(booking.getBookingId());
                response.setUserId(booking.getUserId());
                response.setShowtimeId(booking.getShowtimeId());
                response.setAmount(booking.getAmount());
                response.setStatus(booking.getStatus());
                // Hạn giữ ghế thật của vé: booking-service lưu lúc claim ghế bên Movie Service
                response.setHoldUntil(booking.getPaymentExpiresAt());

                List<Long> seatIds = getBookingSeats(booking.getBookingId())
                                .stream()
                                .map(BookingSeat::getShowtimeSeatId)
                                .collect(Collectors.toList());

                response.setSeatIds(seatIds);

                return response;
        }
}
