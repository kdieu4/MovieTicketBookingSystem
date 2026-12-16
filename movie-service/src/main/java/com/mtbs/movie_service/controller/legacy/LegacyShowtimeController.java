package com.mtbs.movie_service.controller.legacy;

import com.mtbs.movie_service.controller.ShowtimeController;
import com.mtbs.movie_service.domain.dto.request.SeatActionRequest;
import com.mtbs.movie_service.domain.dto.request.ShowtimeRequest;
import com.mtbs.movie_service.domain.dto.response.SeatActionResponse;
import com.mtbs.movie_service.domain.dto.response.ShowtimeResponse;
import com.mtbs.movie_service.domain.dto.response.ShowtimeSearchResponse;
import com.mtbs.movie_service.domain.dto.response.ShowtimeSeatResponse;
import com.mtbs.movie_service.service.ShowtimeService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

/**
 * Endpoint RPC cu cua suat chieu va ghe.
 *
 * <p>{@code /api/getShowtimeById} trung chuc nang voi {@code GET /api/showtimes/{id}}
 * nen chi duoc giu tam, khong co endpoint RESTful thay the rieng.
 *
 * <p>{@code POST /api/confirmSeats} da bi xoa (khong co caller, la endpoint cong khai
 * chot duoc ghe khong can thanh toan); thay the la
 * {@code POST /api/internal/showtimes/{id}/seat-confirmations}.
 *
 * @deprecated dung {@link ShowtimeController} ({@code /api/showtimes}). Se bi xoa o giai doan 5.
 */
@Deprecated
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class LegacyShowtimeController {

    private final ShowtimeController showtimeController;
    private final ShowtimeService showtimeService;

    @Deprecated
    @GetMapping("/getShowtimes")
    public ResponseEntity<?> getAllShowtimes(
            @RequestParam(required = false) Long movieId,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest,
                showtimeController.getShowtimes(movieId, null, null, null, null));
    }

    @Deprecated
    @GetMapping("/getShowtimeById")
    public ResponseEntity<ShowtimeResponse> getShowtimeById(
            @RequestParam Long id,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, showtimeController.getShowtimeById(id));
    }

    @Deprecated
    @GetMapping("/searchShowtimes")
    public ResponseEntity<?> searchShowtimes(
            @RequestParam String city,
            @RequestParam(required = false) String cinema,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(required = false) String movieTitle,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest,
                showtimeController.getShowtimes(null, city, cinema, date, movieTitle));
    }

    @Deprecated
    @GetMapping("/getSeatsByShowtime")
    public ResponseEntity<List<ShowtimeSeatResponse>> getSeatsByShowtime(
            @RequestParam Long showtimeId,
            @RequestParam(required = false) String sessionId,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest,
                showtimeController.getSeatsByShowtime(showtimeId, sessionId));
    }

    /**
     * Giu ghe. Endpoint cu tra 200 (khong phai 201) nen khong goi thang controller
     * RESTful (endpoint do tra 201 + Location), chi goi cung service de giu nguyen
     * status code cho client cu.
     */
    @Deprecated
    @PostMapping("/holdSeats")
    public ResponseEntity<SeatActionResponse> holdSeats(
            @RequestParam Long showtimeId,
            @Valid @RequestBody SeatActionRequest request,
            HttpServletRequest httpRequest) {
        SeatActionResponse response = showtimeService.holdSeats(showtimeId, request);
        return DeprecationSupport.deprecated(httpRequest, ResponseEntity.ok(response));
    }

    @Deprecated
    @PostMapping("/releaseSeats")
    public ResponseEntity<SeatActionResponse> releaseSeats(
            @RequestParam Long showtimeId,
            @Valid @RequestBody SeatActionRequest request,
            HttpServletRequest httpRequest) {
        SeatActionResponse response = showtimeService.releaseSeats(showtimeId, request);
        return DeprecationSupport.deprecated(httpRequest, ResponseEntity.ok(response));
    }

    @Deprecated
    @PostMapping("/createShowtime")
    public ResponseEntity<ShowtimeResponse> createShowtime(
            @Valid @RequestBody ShowtimeRequest request,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, showtimeController.createShowtime(request));
    }

    @Deprecated
    @PutMapping("/updateShowtime")
    public ResponseEntity<ShowtimeResponse> updateShowtime(
            @RequestParam Long id,
            @Valid @RequestBody ShowtimeRequest request,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, showtimeController.updateShowtime(id, request));
    }

    @Deprecated
    @DeleteMapping("/deleteShowtime")
    public ResponseEntity<Void> deleteShowtime(
            @RequestParam Long id,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, showtimeController.deleteShowtime(id));
    }
}
