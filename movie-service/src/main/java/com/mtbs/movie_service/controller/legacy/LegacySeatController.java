package com.mtbs.movie_service.controller.legacy;

import com.mtbs.movie_service.controller.SeatController;
import com.mtbs.movie_service.domain.dto.request.SeatRequest;
import com.mtbs.movie_service.domain.dto.response.SeatResponse;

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
    public ResponseEntity<List<SeatResponse>> getSeatsByRoom(@RequestParam Long roomId) {
        return DeprecationSupport.deprecated(seatController.getSeatsByRoom(roomId));
    }

    @Deprecated
    @GetMapping("/getSeatById")
    public ResponseEntity<SeatResponse> getSeatById(@RequestParam Long id) {
        return DeprecationSupport.deprecated(seatController.getSeatById(id));
    }

    @Deprecated
    @PostMapping("/createSeat")
    public ResponseEntity<SeatResponse> createSeat(@Valid @RequestBody SeatRequest request) {
        return DeprecationSupport.deprecated(seatController.createSeat(request.roomId(), request));
    }

    @Deprecated
    @PutMapping("/updateSeat")
    public ResponseEntity<SeatResponse> updateSeat(
            @RequestParam Long id,
            @Valid @RequestBody SeatRequest request) {
        return DeprecationSupport.deprecated(seatController.updateSeat(id, request));
    }

    @Deprecated
    @DeleteMapping("/deleteSeat")
    public ResponseEntity<Void> deleteSeat(@RequestParam Long id) {
        return DeprecationSupport.deprecated(seatController.deleteSeat(id));
    }
}
