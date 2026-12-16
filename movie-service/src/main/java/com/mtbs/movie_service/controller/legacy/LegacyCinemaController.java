package com.mtbs.movie_service.controller.legacy;

import com.mtbs.movie_service.controller.CinemaController;
import com.mtbs.movie_service.domain.dto.request.CinemaRequest;
import com.mtbs.movie_service.domain.dto.response.CinemaResponse;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Endpoint RPC cu cua rap chieu.
 *
 * @deprecated dung {@link CinemaController} ({@code /api/cinemas}). Se bi xoa o giai doan 5.
 */
@Deprecated
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class LegacyCinemaController {

    private final CinemaController cinemaController;

    @Deprecated
    @GetMapping("/getCinemas")
    public ResponseEntity<?> getCinemas(
            @RequestParam(required = false) Integer page,
            @RequestParam(required = false) Integer size) {
        return DeprecationSupport.deprecated(
                cinemaController.getCinemas(null, null, page, size));
    }

    @Deprecated
    @GetMapping("/getCinemaById")
    public ResponseEntity<CinemaResponse> getCinemaById(@RequestParam Long id) {
        return DeprecationSupport.deprecated(cinemaController.getCinemaById(id));
    }

    @Deprecated
    @GetMapping("/getCities")
    public ResponseEntity<List<String>> getAllCities() {
        return DeprecationSupport.deprecated(cinemaController.getAllCities());
    }

    @Deprecated
    @GetMapping("/getCinemasByCity")
    public ResponseEntity<?> getCinemasByCity(
            @RequestParam String city,
            @RequestParam(required = false) String movieTitle,
            @RequestParam(required = false) Integer page,
            @RequestParam(required = false) Integer size) {
        return DeprecationSupport.deprecated(
                cinemaController.getCinemas(city, movieTitle, page, size));
    }

    @Deprecated
    @PostMapping("/createCinema")
    public ResponseEntity<CinemaResponse> createCinema(@Valid @RequestBody CinemaRequest request) {
        return DeprecationSupport.deprecated(cinemaController.createCinema(request));
    }

    @Deprecated
    @PutMapping("/updateCinema")
    public ResponseEntity<CinemaResponse> updateCinema(
            @RequestParam Long id,
            @Valid @RequestBody CinemaRequest request) {
        return DeprecationSupport.deprecated(cinemaController.updateCinema(id, request));
    }

    @Deprecated
    @DeleteMapping("/deleteCinema")
    public ResponseEntity<Void> deleteCinema(@RequestParam Long id) {
        return DeprecationSupport.deprecated(cinemaController.deleteCinema(id));
    }
}
