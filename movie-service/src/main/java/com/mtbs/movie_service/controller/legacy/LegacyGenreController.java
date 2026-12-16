package com.mtbs.movie_service.controller.legacy;

import com.mtbs.movie_service.controller.GenreController;
import com.mtbs.movie_service.domain.dto.request.GenreRequest;
import com.mtbs.movie_service.domain.dto.response.GenreResponse;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Endpoint RPC cu cua the loai.
 *
 * @deprecated dung {@link GenreController} ({@code /api/genres}). Se bi xoa o giai doan 5.
 */
@Deprecated
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class LegacyGenreController {

    private final GenreController genreController;

    @Deprecated
    @GetMapping("/getGenres")
    public ResponseEntity<List<GenreResponse>> getAllGenres(HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, genreController.getAllGenres());
    }

    @Deprecated
    @GetMapping("/getGenreById")
    public ResponseEntity<GenreResponse> getGenreById(
            @RequestParam Long id,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, genreController.getGenreById(id));
    }

    @Deprecated
    @PostMapping("/createGenre")
    public ResponseEntity<GenreResponse> createGenre(
            @Valid @RequestBody GenreRequest request,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, genreController.createGenre(request));
    }

    @Deprecated
    @PutMapping("/updateGenre")
    public ResponseEntity<GenreResponse> updateGenre(
            @RequestParam Long id,
            @Valid @RequestBody GenreRequest request,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, genreController.updateGenre(id, request));
    }

    @Deprecated
    @DeleteMapping("/deleteGenre")
    public ResponseEntity<Void> deleteGenre(
            @RequestParam Long id,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, genreController.deleteGenre(id));
    }
}
