package com.mtbs.movie_service.controller.legacy;

import com.mtbs.movie_service.controller.RoomController;
import com.mtbs.movie_service.domain.dto.request.RoomRequest;
import com.mtbs.movie_service.domain.dto.response.RoomResponse;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Endpoint RPC cu cua phong chieu.
 *
 * @deprecated dung {@link RoomController} ({@code /api/rooms}). Se bi xoa o giai doan 5.
 */
@Deprecated
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class LegacyRoomController {

    private final RoomController roomController;

    @Deprecated
    @GetMapping("/getRooms")
    public ResponseEntity<List<RoomResponse>> getRooms(@RequestParam(required = false) Long cinemaId) {
        return DeprecationSupport.deprecated(roomController.getRooms(cinemaId));
    }

    @Deprecated
    @GetMapping("/getRoomById")
    public ResponseEntity<RoomResponse> getRoomById(@RequestParam Long id) {
        return DeprecationSupport.deprecated(roomController.getRoomById(id));
    }

    @Deprecated
    @PostMapping("/createRoom")
    public ResponseEntity<RoomResponse> createRoom(@Valid @RequestBody RoomRequest request) {
        return DeprecationSupport.deprecated(roomController.createRoom(request));
    }

    @Deprecated
    @PutMapping("/updateRoom")
    public ResponseEntity<RoomResponse> updateRoom(
            @RequestParam Long id,
            @Valid @RequestBody RoomRequest request) {
        return DeprecationSupport.deprecated(roomController.updateRoom(id, request));
    }

    @Deprecated
    @DeleteMapping("/deleteRoom")
    public ResponseEntity<Void> deleteRoom(@RequestParam Long id) {
        return DeprecationSupport.deprecated(roomController.deleteRoom(id));
    }
}
