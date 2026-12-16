package com.mtbs.movie_service.controller;

import com.mtbs.movie_service.domain.dto.request.MovieRequest;
import com.mtbs.movie_service.domain.dto.response.MovieResponse;
import com.mtbs.movie_service.domain.dto.response.TmdbReviewResponse;
import com.mtbs.movie_service.domain.entity.enums.MovieStatus;
import com.mtbs.movie_service.service.MovieService;
import com.mtbs.movie_service.service.TmdbService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

/**
 * API phim theo chuẩn RESTful: tài nguyên là {@code /api/movies}.
 *
 * <p>Tham số lọc và phân trang nằm trong query, id nằm trong path. Endpoint cũ
 * dạng RPC ({@code /api/getMovies}, ...) vẫn được phục vụ trong
 * {@link com.mtbs.movie_service.controller.legacy.LegacyMovieController}.
 */
@RestController
@RequestMapping("/api/movies")
@RequiredArgsConstructor
public class MovieController {

    private final MovieService movieService;
    private final TmdbService tmdbService;

    /** Danh sách phim, có thể lọc theo trạng thái, thể loại, tên. */
    @GetMapping
    public ResponseEntity<?> getMovies(
            @RequestParam(required = false) MovieStatus status,
            @RequestParam(required = false) List<Long> genreIds,
            @RequestParam(required = false) String title,
            @RequestParam(required = false) Integer page,
            @RequestParam(required = false) Integer size) {
        // Khong truyen page/size thi tra mang nhu cu, nho vay client cu khong bi vo.
        if (page == null && size == null) {
            return ResponseEntity.ok(movieService.searchMovies(status, genreIds, title));
        }
        return ResponseEntity.ok(movieService.searchMoviesPaged(
                status, genreIds, title, page == null ? 0 : page, size == null ? 0 : size));
    }

    /** Chi tra ten phim, dung cho dropdown va SEO. */
    @GetMapping("/titles")
    public ResponseEntity<List<String>> getMovieTitles(@RequestParam(required = false) MovieStatus status) {
        return ResponseEntity.ok(movieService.getMovieTitles(status));
    }

    /** Tim phim theo tu khoa (du lieu lay tu TMDB). */
    @GetMapping("/search")
    public ResponseEntity<List<MovieResponse>> searchMovies(
            @RequestParam("q") String q,
            @RequestParam(defaultValue = "6") int limit) {
        return ResponseEntity.ok(movieService.searchByKeyword(q, limit));
    }

    @GetMapping("/{id}")
    public ResponseEntity<MovieResponse> getMovieById(@PathVariable Long id) {
        return ResponseEntity.ok(movieService.getMovieById(id));
    }

    /** Review lay tu TMDB cho trang chi tiet phim. */
    @GetMapping("/{id}/reviews")
    public ResponseEntity<List<TmdbReviewResponse>> getMovieReviews(@PathVariable Long id) {
        return ResponseEntity.ok(tmdbService.getReviews(id));
    }

    @PostMapping
    public ResponseEntity<MovieResponse> createMovie(@Valid @RequestBody MovieRequest request) {
        MovieResponse response = movieService.createMovie(request);
        return ResponseEntity.created(URI.create("/api/movies/" + response.movieId())).body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<MovieResponse> updateMovie(
            @PathVariable Long id,
            @Valid @RequestBody MovieRequest request) {
        return ResponseEntity.ok(movieService.updateMovie(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMovie(@PathVariable Long id) {
        movieService.deleteMovie(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
