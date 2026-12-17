package com.mtbs.booking_service.mail;

import com.mtbs.booking_service.client.MovieServiceClient;
import com.mtbs.booking_service.client.UserServiceClient;
import com.mtbs.booking_service.domain.dto.response.MovieResponse;
import com.mtbs.booking_service.domain.dto.response.SeatResponse;
import com.mtbs.booking_service.domain.dto.response.ShowtimeResponse;
import com.mtbs.booking_service.domain.dto.response.UserResponse;
import com.mtbs.booking_service.domain.entity.Booking;
import jakarta.mail.internet.MimeMessage;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.text.DecimalFormat;
import java.text.DecimalFormatSymbols;
import java.time.OffsetDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * Gửi email xác nhận thanh toán khi booking chuyển sang PAID.
 *
 * <p>Email dạng multipart/alternative: bản text/plain trước, bản HTML sau
 * (bảng 600px, CSS inline) để hiển thị được cả trong client chặn HTML.
 * Lỗi gửi mail chỉ ghi log, không làm hỏng luồng đơn hàng.
 */
@Component
@Slf4j
public class BookingConfirmationMailer {

    private static final ZoneId CINEMA_ZONE = ZoneId.of("Asia/Ho_Chi_Minh");
    private static final DateTimeFormatter SHOWTIME_FORMAT =
            DateTimeFormatter.ofPattern("HH:mm 'ngày' dd/MM/yyyy", Locale.forLanguageTag("vi-VN"));

    private final JavaMailSender mailSender;
    private final UserServiceClient userServiceClient;
    private final MovieServiceClient movieServiceClient;
    private final String fromAddress;

    public BookingConfirmationMailer(
            JavaMailSender mailSender,
            UserServiceClient userServiceClient,
            MovieServiceClient movieServiceClient,
            @Value("${booking.mail.from:}") String fromAddress) {

        this.mailSender = mailSender;
        this.userServiceClient = userServiceClient;
        this.movieServiceClient = movieServiceClient;
        this.fromAddress = fromAddress;
    }

    /** Thông tin vé hiển thị trong email; tách riêng để test render không cần network. */
    record TicketDetails(
            String movieTitle,
            String cinema,
            String cinemaAddress,
            String room,
            String showtime,
            String seats) {
    }

    public void sendBookingConfirmation(Booking booking, List<Long> seatIds) {

        if (fromAddress == null || fromAddress.isBlank()) {
            log.warn("Chưa cấu hình SMTP_USER, bỏ qua email xác nhận đơn {}",
                    booking.getBookingCode());
            return;
        }

        try {
            UserResponse user = userServiceClient.getUserProfileById(booking.getUserId());

            if (user == null || user.getEmail() == null || user.getEmail().isBlank()) {
                log.warn("Không tìm thấy email người dùng cho đơn {}", booking.getBookingCode());
                return;
            }

            String fullName = user.getFullName() == null || user.getFullName().isBlank()
                    ? "bạn"
                    : user.getFullName().trim();
            TicketDetails details = resolveTicketDetails(booking, seatIds);

            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(
                    message, true, StandardCharsets.UTF_8.name());

            helper.setFrom(fromAddress, "Seenema");
            helper.setTo(user.getEmail().trim());
            helper.setSubject(buildSubject(booking));
            helper.setText(
                    buildText(fullName, booking, details),
                    buildHtml(fullName, booking, details));

            mailSender.send(message);
            log.info("Đã gửi email xác nhận thanh toán cho đơn {}", booking.getBookingCode());

        } catch (Exception ex) {
            log.error("Không gửi được email xác nhận thanh toán cho đơn {}: {}",
                    booking.getBookingCode(), ex.getMessage());
        }
    }

    private TicketDetails resolveTicketDetails(Booking booking, List<Long> seatIds) {

        ShowtimeResponse showtime = null;
        try {
            showtime = movieServiceClient.getShowtimeById(booking.getShowtimeId());
        } catch (RuntimeException ex) {
            log.warn("Không lấy được suất chiếu {} cho email: {}",
                    booking.getShowtimeId(), ex.getMessage());
        }

        String movieTitle = "—";
        if (showtime != null && showtime.getMovieId() != null) {
            movieTitle = "Phim #" + showtime.getMovieId();
            try {
                MovieResponse movie = movieServiceClient.getMovieById(showtime.getMovieId());
                if (movie != null && movie.getTitle() != null && !movie.getTitle().isBlank()) {
                    movieTitle = movie.getTitle().trim();
                }
            } catch (RuntimeException ex) {
                log.warn("Không lấy được tên phim {} cho email: {}",
                        showtime.getMovieId(), ex.getMessage());
            }
        }

        String cinema = showtime == null || showtime.getCinemaName() == null
                || showtime.getCinemaName().isBlank()
                        ? "—"
                        : showtime.getCinemaName().trim();

        String address = "";
        if (showtime != null) {
            String addressLine = showtime.getCinemaAddress() == null
                    ? "" : showtime.getCinemaAddress().trim();
            String city = showtime.getCinemaCity() == null
                    ? "" : showtime.getCinemaCity().trim();
            if (addressLine.isEmpty()) {
                address = city;
            } else if (city.isEmpty()) {
                address = addressLine;
            } else {
                address = addressLine + ", " + city;
            }
        }

        String room = "—";
        if (showtime != null) {
            if (showtime.getRoomName() != null && !showtime.getRoomName().isBlank()) {
                room = showtime.getRoomName().trim();
            } else if (showtime.getRoomId() != null) {
                room = "Phòng #" + showtime.getRoomId();
            }
        }

        String showtimeLabel = showtime == null
                ? "Suất chiếu #" + booking.getShowtimeId()
                : formatShowtime(showtime.getStartTime());

        return new TicketDetails(
                movieTitle,
                cinema,
                address,
                room,
                showtimeLabel,
                resolveSeatLabels(booking.getShowtimeId(), seatIds));
    }

    String buildSubject(Booking booking) {
        return "Thanh toán thành công - Đơn " + booking.getBookingCode();
    }

    String buildText(String fullName, Booking booking, TicketDetails details) {
        StringBuilder text = new StringBuilder()
                .append("Xin chào ").append(fullName).append(",\n\n")
                .append("Seenema xác nhận đơn đặt vé ").append(booking.getBookingCode())
                .append(" đã được thanh toán thành công.\n\n")
                .append("Phim: ").append(details.movieTitle()).append("\n")
                .append("Rạp: ").append(details.cinema()).append("\n");

        if (!details.cinemaAddress().isBlank()) {
            text.append("Địa chỉ: ").append(details.cinemaAddress()).append("\n");
        }

        return text
                .append("Phòng: ").append(details.room()).append("\n")
                .append("Suất chiếu: ").append(details.showtime()).append("\n")
                .append("Ghế: ").append(details.seats()).append("\n")
                .append("Mã đơn: ").append(booking.getBookingCode()).append("\n")
                .append("Tổng thanh toán: ").append(formatAmount(booking.getAmount())).append("\n\n")
                .append("Email này được gửi tự động, vui lòng không trả lời.\n")
                .toString();
    }

    String buildHtml(String fullName, Booking booking, TicketDetails details) {
        String name = escapeHtml(fullName);
        String code = escapeHtml(booking.getBookingCode());
        String amount = escapeHtml(formatAmount(booking.getAmount()));

        StringBuilder rows = new StringBuilder();
        rows.append(detailRow("Phim", escapeHtml(details.movieTitle())));
        rows.append(detailRow("Rạp", escapeHtml(details.cinema())));
        if (!details.cinemaAddress().isBlank()) {
            rows.append(detailRow("Địa chỉ", escapeHtml(details.cinemaAddress())));
        }
        rows.append(detailRow("Phòng", escapeHtml(details.room())));
        rows.append(detailRow("Suất chiếu", escapeHtml(details.showtime())));
        rows.append(detailRow("Ghế", escapeHtml(details.seats())));
        rows.append(detailRow("Mã đơn", code));
        rows.append(detailRow("Tổng thanh toán", amount, true));

        return "<!DOCTYPE html>\n"
                + "<html lang=\"vi\">\n"
                + "<head>\n"
                + "  <meta charset=\"UTF-8\">\n"
                + "  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n"
                + "  <title>Thanh toán thành công</title>\n"
                + "</head>\n"
                + "<body style=\"margin:0;padding:0;background-color:#f3f4f6;font-family:Arial,Helvetica,sans-serif;color:#111827;\">\n"
                + "  <table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"background-color:#f3f4f6;\">\n"
                + "    <tr>\n"
                + "      <td align=\"center\" style=\"padding:24px 12px;\">\n"
                + "        <table role=\"presentation\" width=\"600\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"width:100%;max-width:600px;background-color:#ffffff;border-radius:8px;overflow:hidden;\">\n"
                + "          <tr>\n"
                + "            <td style=\"background-color:#111827;padding:20px 24px;color:#ffffff;font-size:20px;font-weight:bold;\">Seenema</td>\n"
                + "          </tr>\n"
                + "          <tr>\n"
                + "            <td style=\"padding:24px;\">\n"
                + "              <h1 style=\"margin:0 0 16px;font-size:22px;line-height:1.3;color:#111827;\">Thanh toán thành công</h1>\n"
                + "              <p style=\"margin:0 0 12px;font-size:15px;line-height:1.6;\">Xin chào " + name + ",</p>\n"
                + "              <p style=\"margin:0 0 20px;font-size:15px;line-height:1.6;\">Seenema xác nhận đơn đặt vé <strong>" + code + "</strong> đã được thanh toán thành công.</p>\n"
                + "              <table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"border:1px solid #e5e7eb;border-radius:6px;margin-bottom:4px;\">\n"
                + rows
                + "              </table>\n"
                + "              <p style=\"margin:24px 0 0;font-size:13px;line-height:1.6;color:#6b7280;\">Email này được gửi tự động, vui lòng không trả lời.</p>\n"
                + "            </td>\n"
                + "          </tr>\n"
                + "        </table>\n"
                + "      </td>\n"
                + "    </tr>\n"
                + "  </table>\n"
                + "</body>\n"
                + "</html>\n";
    }

    private static String detailRow(String label, String value) {
        return detailRow(label, value, false);
    }

    private static String detailRow(String label, String value, boolean last) {
        String border = last ? "" : "border-bottom:1px solid #e5e7eb;";
        return "                <tr>\n"
                + "                  <td style=\"padding:10px 14px;font-size:14px;color:#6b7280;" + border + "white-space:nowrap;vertical-align:top;\">" + label + "</td>\n"
                + "                  <td style=\"padding:10px 14px;font-size:14px;font-weight:bold;text-align:right;" + border + "\">" + value + "</td>\n"
                + "                </tr>\n";
    }

    private String resolveSeatLabels(Long showtimeId, List<Long> seatIds) {

        if (seatIds == null || seatIds.isEmpty()) {
            return "—";
        }

        Map<Long, String> labels = Map.of();

        try {
            List<SeatResponse> seats = movieServiceClient.getSeatsByShowtime(showtimeId);
            if (seats != null) {
                labels = seats.stream()
                        .filter(seat -> seat.getId() != null)
                        .collect(Collectors.toMap(
                                SeatResponse::getId,
                                seat -> (safe(seat.getSeatRow() != null ? seat.getSeatRow() : seat.getRow())
                                        + safe(seat.getSeatNumber() != null
                                                ? String.valueOf(seat.getSeatNumber())
                                                : seat.getNumber() == null
                                                        ? ""
                                                        : String.valueOf(seat.getNumber())))
                                        .trim(),
                                (first, second) -> first));
            }
        } catch (RuntimeException ex) {
            log.warn("Không lấy được tên ghế của suất chiếu {}: {}", showtimeId, ex.getMessage());
        }

        final Map<Long, String> seatLabels = labels;

        return seatIds.stream()
                .map(id -> {
                    String label = seatLabels.get(id);
                    return label == null || label.isBlank() ? "#" + id : label;
                })
                .collect(Collectors.joining(", "));
    }

    private static String safe(String value) {
        return value == null ? "" : value.trim();
    }

    private static String formatShowtime(OffsetDateTime startTime) {
        if (startTime == null) {
            return "—";
        }
        return startTime.atZoneSameInstant(CINEMA_ZONE).format(SHOWTIME_FORMAT);
    }

    private static String formatAmount(double amount) {
        DecimalFormatSymbols symbols = DecimalFormatSymbols.getInstance(Locale.US);
        symbols.setGroupingSeparator('.');
        return new DecimalFormat("#,##0", symbols).format(amount) + " ₫";
    }

    private static String escapeHtml(String value) {
        return value
                .replace("&", "&amp;")
                .replace("<", "&lt;")
                .replace(">", "&gt;")
                .replace("\"", "&quot;")
                .replace("'", "&#39;");
    }
}
