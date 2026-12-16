package com.mtbs.movie_service.controller;

import com.mtbs.movie_service.domain.dto.request.CinemaRequest;
import com.mtbs.movie_service.domain.dto.response.CinemaResponse;
import com.mtbs.movie_service.service.CinemaService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

/**
 * API rap chieu theo chuan RESTful: tai nguyen la {@code /api/cinemas}.
 *
 * <p>Loc theo thanh pho/phim nam trong query nen hai endpoint cu
 * {@code /api/getCinemas} va {@code /api/getCinemasByCity} duoc gop lam mot.
 * Endpoint cu van duoc phuc vu trong
 * {@link com.mtbs.movie_service.controller.legacy.LegacyCinemaController}.
 */
@RestController
@RequestMapping("/api/cinemas")
@RequiredArgsConstructor
public class CinemaController {

    private final CinemaService cinemaService;

    /** Danh sach rap; {@code city} va {@code movieTitle} la bo loc tuy chon. */
    @GetMapping
    public ResponseEntity<?> getCinemas(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String movieTitle,
            @RequestParam(required = false) Integer page,
            @RequestParam(required = false) Integer size) {
        boolean hasCity = city != null && !city.isBlank();

        // Khong truyen page/size thi tra mang nhu cu de khong lam vo client cu.
        if (page == null && size == null) {
            return ResponseEntity.ok(hasCity
                    ? cinemaService.getCinemasByCity(city, movieTitle)
                    : cinemaService.getAllCinemas());
        }
        return ResponseEntity.ok(hasCity
                ? cinemaService.getCinemasByCityPaged(city, movieTitle,
                        page == null ? 0 : page, size == null ? 0 : size)
                : cinemaService.getAllCinemasPaged(page == null ? 0 : page, size == null ? 0 : size));
    }

    /** Danh sach tinh/thanh co rap. */
    @GetMapping("/cities")
    public ResponseEntity<List<String>> getAllCities() {
        return ResponseEntity.ok(cinemaService.getAllCities());
    }

    @GetMapping("/{id}")
    public ResponseEntity<CinemaResponse> getCinemaById(@PathVariable Long id) {
        return ResponseEntity.ok(cinemaService.getCinemaById(id));
    }

    @PostMapping
    public ResponseEntity<CinemaResponse> createCinema(@Valid @RequestBody CinemaRequest request) {
        CinemaResponse response = cinemaService.createCinema(request);
        return ResponseEntity.created(URI.create("/api/cinemas/" + response.cinemaId())).body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<CinemaResponse> updateCinema(
            @PathVariable Long id,
            @Valid @RequestBody CinemaRequest request) {
        return ResponseEntity.ok(cinemaService.updateCinema(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCinema(@PathVariable Long id) {
        cinemaService.deleteCinema(id);
        return ResponseEntity.noContent().build();
    }
}
