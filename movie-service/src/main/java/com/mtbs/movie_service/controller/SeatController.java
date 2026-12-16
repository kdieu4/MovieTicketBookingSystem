package com.mtbs.movie_service.controller;

import com.mtbs.movie_service.domain.dto.request.SeatRequest;
import com.mtbs.movie_service.domain.dto.response.SeatResponse;
import com.mtbs.movie_service.service.SeatService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

/**
 * API ghe theo chuan RESTful.
 *
 * <p>Ghe cua mot phong la tai nguyen con: {@code /api/rooms/{roomId}/seats}.
 * Ghe doc lap nam o {@code /api/seats/{id}}. Endpoint cu
 * ({@code /api/getSeatsByRoomId}, ...) van duoc phuc vu trong
 * {@link com.mtbs.movie_service.controller.legacy.LegacySeatController}.
 */
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class SeatController {

    private final SeatService seatService;

    /** So do ghe cua mot phong chieu. */
    @GetMapping("/rooms/{roomId}/seats")
    public ResponseEntity<List<SeatResponse>> getSeatsByRoom(@PathVariable Long roomId) {
        return ResponseEntity.ok(seatService.getSeatsByRoomId(roomId));
    }

    @GetMapping("/seats/{id}")
    public ResponseEntity<SeatResponse> getSeatById(@PathVariable Long id) {
        return ResponseEntity.ok(seatService.getSeatById(id));
    }

    /**
     * Tao ghe trong phong. {@code roomId} lay tu path nen gia tri trong body bi ghi de,
     * nho vay khong phai doi {@link SeatRequest}.
     */
    @PostMapping("/rooms/{roomId}/seats")
    public ResponseEntity<SeatResponse> createSeat(
            @PathVariable Long roomId,
            @Valid @RequestBody SeatRequest request) {
        SeatRequest normalized = new SeatRequest(
                roomId, request.seatRow(), request.seatNumber(), request.seatType());
        SeatResponse response = seatService.createSeat(normalized);
        return ResponseEntity.created(URI.create("/api/seats/" + response.id())).body(response);
    }

    @PutMapping("/seats/{id}")
    public ResponseEntity<SeatResponse> updateSeat(
            @PathVariable Long id,
            @Valid @RequestBody SeatRequest request) {
        return ResponseEntity.ok(seatService.updateSeat(id, request));
    }

    @DeleteMapping("/seats/{id}")
    public ResponseEntity<Void> deleteSeat(@PathVariable Long id) {
        seatService.deleteSeat(id);
        return ResponseEntity.noContent().build();
    }
}
