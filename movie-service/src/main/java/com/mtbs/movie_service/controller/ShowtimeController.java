package com.mtbs.movie_service.controller;

import com.mtbs.movie_service.domain.dto.request.SeatActionRequest;
import com.mtbs.movie_service.domain.dto.request.ShowtimeRequest;
import com.mtbs.movie_service.domain.dto.response.SeatActionResponse;
import com.mtbs.movie_service.domain.dto.response.ShowtimeResponse;
import com.mtbs.movie_service.domain.dto.response.ShowtimeSeatResponse;
import com.mtbs.movie_service.service.ShowtimeService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.time.LocalDate;
import java.util.List;

/**
 * API suat chieu theo chuan RESTful: tai nguyen la {@code /api/showtimes}.
 *
 * <p>Ghe cua suat chieu la {@code /api/showtimes/{id}/seats}; thao tac giu/nha ghe
 * la tai nguyen con {@code seat-holds}. Endpoint cu ({@code /api/holdSeats}, ...)
 * van duoc phuc vu trong
 * {@link com.mtbs.movie_service.controller.legacy.LegacyShowtimeController}.
 */
@RestController
@RequestMapping("/api/showtimes")
@RequiredArgsConstructor
public class ShowtimeController {

    private final ShowtimeService showtimeService;

    /**
     * Danh sach suat chieu. {@code movieId} de loc theo phim; {@code city}, {@code cinema},
     * {@code date}, {@code movieTitle} de tim suat chieu (gop tu {@code /api/searchShowtimes}).
     * {@code date} khong kem {@code city}/{@code movieTitle} thi loc theo dung ngay bat dau
     * (gio Viet Nam); khong truyen gi thi tra toan bo nhu cu.
     */
    @GetMapping
    public ResponseEntity<?> getShowtimes(
            @RequestParam(required = false) Long movieId,
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String cinema,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(required = false) String movieTitle) {
        if (city != null && !city.isBlank()) {
            return ResponseEntity.ok(showtimeService.searchShowtimes(city, cinema, date, movieTitle));
        }
        if (movieId != null) {
            return ResponseEntity.ok(showtimeService.getShowtimesByMovieId(movieId));
        }
        if (date != null) {
            return ResponseEntity.ok(showtimeService.getShowtimesByDate(date));
        }
        return ResponseEntity.ok(showtimeService.getAllShowtimes());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ShowtimeResponse> getShowtimeById(@PathVariable Long id) {
        return ResponseEntity.ok(showtimeService.getShowtimeById(id));
    }

    /** Trang thai ghe cua suat chieu. */
    @GetMapping("/{showtimeId}/seats")
    public ResponseEntity<List<ShowtimeSeatResponse>> getSeatsByShowtime(
            @PathVariable Long showtimeId,
            @RequestParam(required = false) String sessionId) {
        return ResponseEntity.ok(showtimeService.getSeatsByShowtime(showtimeId, sessionId));
    }

    /** Giu ghe tam thoi; 409 khi co ghe da bi nguoi khac giu hoac da ban. */
    @PostMapping("/{showtimeId}/seat-holds")
    public ResponseEntity<SeatActionResponse> holdSeats(
            @PathVariable Long showtimeId,
            @Valid @RequestBody SeatActionRequest request) {
        SeatActionResponse response = showtimeService.holdSeats(showtimeId, request);
        return ResponseEntity
                .created(URI.create("/api/showtimes/" + showtimeId + "/seat-holds"))
                .body(response);
    }

    /** Nha ghe dang giu. Tham so nam trong query de DELETE khong phai mang body. */
    @DeleteMapping("/{showtimeId}/seat-holds")
    public ResponseEntity<Void> releaseSeats(
            @PathVariable Long showtimeId,
            @RequestParam List<Long> seatIds,
            @RequestParam String sessionId) {
        showtimeService.releaseSeats(showtimeId, toSeatActionRequest(sessionId, seatIds));
        return ResponseEntity.noContent().build();
    }

    @PostMapping
    public ResponseEntity<ShowtimeResponse> createShowtime(@Valid @RequestBody ShowtimeRequest request) {
        ShowtimeResponse response = showtimeService.createShowtime(request);
        return ResponseEntity.created(URI.create("/api/showtimes/" + response.showtimeId())).body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ShowtimeResponse> updateShowtime(
            @PathVariable Long id,
            @Valid @RequestBody ShowtimeRequest request) {
        return ResponseEntity.ok(showtimeService.updateShowtime(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteShowtime(@PathVariable Long id) {
        showtimeService.deleteShowtime(id);
        return ResponseEntity.noContent().build();
    }

    /**
     * Dung lai dung {@link SeatActionRequest} de giu nguyen validate cua service khi
     * tham so den tu query thay vi body.
     */
    private SeatActionRequest toSeatActionRequest(String sessionId, List<Long> seatIds) {
        if (sessionId == null || sessionId.isBlank()) {
            throw new IllegalArgumentException("sessionId không được để trống");
        }
        if (sessionId.length() > 100) {
            throw new IllegalArgumentException("sessionId tối đa 100 ký tự");
        }
        if (seatIds == null || seatIds.isEmpty()) {
            throw new IllegalArgumentException("seatIds không được để trống");
        }
        if (seatIds.size() > 10) {
            throw new IllegalArgumentException("Mỗi lần chỉ được thao tác tối đa 10 ghế");
        }
        return new SeatActionRequest(sessionId, seatIds);
    }
}
