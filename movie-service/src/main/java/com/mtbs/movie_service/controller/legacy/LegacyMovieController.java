package com.mtbs.movie_service.controller.legacy;

import com.mtbs.movie_service.controller.MovieController;
import com.mtbs.movie_service.domain.dto.request.MovieRequest;
import com.mtbs.movie_service.domain.dto.response.MovieResponse;
import com.mtbs.movie_service.domain.dto.response.TmdbReviewResponse;
import com.mtbs.movie_service.domain.entity.enums.MovieStatus;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Endpoint RPC cu cua phim, giu de khong lam vo client chua kip chuyen.
 *
 * @deprecated dung {@link MovieController} ({@code /api/movies}). Se bi xoa o giai doan 5.
 */
@Deprecated
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class LegacyMovieController {

    private final MovieController movieController;

    @Deprecated
    @GetMapping("/getMovies")
    public ResponseEntity<?> getMovies(
            @RequestParam(required = false) MovieStatus status,
            @RequestParam(required = false) List<Long> genreIds,
            @RequestParam(required = false) String title,
            @RequestParam(required = false) Integer page,
            @RequestParam(required = false) Integer size,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest,
                movieController.getMovies(status, genreIds, title, page, size));
    }

    @Deprecated
    @GetMapping("/getMovieTitles")
    public ResponseEntity<List<String>> getMovieTitles(
            @RequestParam(required = false) MovieStatus status,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, movieController.getMovieTitles(status));
    }

    @Deprecated
    @GetMapping("/searchMovies")
    public ResponseEntity<List<MovieResponse>> searchMovies(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "6") int limit,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, movieController.searchMovies(keyword, limit));
    }

    @Deprecated
    @GetMapping("/getMovieById")
    public ResponseEntity<MovieResponse> getMovieById(
            @RequestParam Long id,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, movieController.getMovieById(id));
    }

    @Deprecated
    @GetMapping("/getMovieReviews")
    public ResponseEntity<List<TmdbReviewResponse>> getMovieReviews(
            @RequestParam Long movieId,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, movieController.getMovieReviews(movieId));
    }

    @Deprecated
    @PostMapping("/createMovie")
    public ResponseEntity<MovieResponse> createMovie(
            @Valid @RequestBody MovieRequest request,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, movieController.createMovie(request));
    }

    @Deprecated
    @PutMapping("/updateMovie")
    public ResponseEntity<MovieResponse> updateMovie(
            @RequestParam Long id,
            @Valid @RequestBody MovieRequest request,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, movieController.updateMovie(id, request));
    }

    @Deprecated
    @DeleteMapping("/deleteMovie")
    public ResponseEntity<Void> deleteMovie(
            @RequestParam Long id,
            HttpServletRequest httpRequest) {
        return DeprecationSupport.deprecated(httpRequest, movieController.deleteMovie(id));
    }
}
