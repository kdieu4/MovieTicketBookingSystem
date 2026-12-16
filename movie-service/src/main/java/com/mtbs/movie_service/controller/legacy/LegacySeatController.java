package com.mtbs.movie_service.controller.legacy;

import com.mtbs.movie_service.controller.SeatController;
import com.mtbs.movie_service.domain.dto.request.SeatRequest;
import com.mtbs.movie_service.domain.dto.response.SeatResponse;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Endpoint RPC cu cua ghe.
 *
 * @deprecated dung {@link SeatController} ({@code /api/rooms/{roomId}/seats}, {@code /api/seats/{id}}).
 * Se bi xoa o giai doan 5.
 */
@Deprecated
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class LegacySeatController {

    private final SeatController seatController;

    @Deprecated
    @GetMapping("/getSeatsByRoomId")
    public ResponseEntity<List<SeatResponse>> getSeatsByRoom(
            @RequestParam Long roomId,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, seatController.getSeatsByRoom(roomId));
    }

    @Deprecated
    @GetMapping("/getSeatById")
    public ResponseEntity<SeatResponse> getSeatById(
            @RequestParam Long id,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, seatController.getSeatById(id));
    }

    @Deprecated
    @PostMapping("/createSeat")
    public ResponseEntity<SeatResponse> createSeat(
            @Valid @RequestBody SeatRequest request,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest,
                seatController.createSeat(request.roomId(), request));
    }

    @Deprecated
    @PutMapping("/updateSeat")
    public ResponseEntity<SeatResponse> updateSeat(
            @RequestParam Long id,
            @Valid @RequestBody SeatRequest request,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, seatController.updateSeat(id, request));
    }

    @Deprecated
    @DeleteMapping("/deleteSeat")
    public ResponseEntity<Void> deleteSeat(
            @RequestParam Long id,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, seatController.deleteSeat(id));
    }
}
