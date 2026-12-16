package com.mtbs.movie_service.controller.legacy;

import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;

import java.util.Map;

/**
 * Danh dau response cua endpoint cu la da bi thay the.
 *
 * <p>Tra them header {@code Deprecation: true} (RFC 9745) va {@code Link} tro toi
 * endpoint RESTful thay the (RFC 8288, {@code rel="successor-version"}), dong thoi
 * ghi log WARN de do luong con bao nhieu client dung alias cu. Khong log header
 * Authorization va khong log body.
 */
final class DeprecationSupport {

    private static final Logger log = LoggerFactory.getLogger(DeprecationSupport.class);

    /** Path cu -> path RESTful thay the, dung cho header Link va log. */
    private static final Map<String, String> SUCCESSORS = Map.ofEntries(
            // Movie
            Map.entry("/api/getMovies", "/api/movies"),
            Map.entry("/api/getMovieTitles", "/api/movies/titles"),
            Map.entry("/api/searchMovies", "/api/movies/search"),
            Map.entry("/api/getMovieById", "/api/movies/{id}"),
            Map.entry("/api/getMovieReviews", "/api/movies/{id}/reviews"),
            Map.entry("/api/createMovie", "/api/movies"),
            Map.entry("/api/updateMovie", "/api/movies/{id}"),
            Map.entry("/api/deleteMovie", "/api/movies/{id}"),
            // Genre
            Map.entry("/api/getGenres", "/api/genres"),
            Map.entry("/api/getGenreById", "/api/genres/{id}"),
            Map.entry("/api/createGenre", "/api/genres"),
            Map.entry("/api/updateGenre", "/api/genres/{id}"),
            Map.entry("/api/deleteGenre", "/api/genres/{id}"),
            // Cinema
            Map.entry("/api/getCinemas", "/api/cinemas"),
            Map.entry("/api/getCinemaById", "/api/cinemas/{id}"),
            Map.entry("/api/getCities", "/api/cinemas/cities"),
            Map.entry("/api/getCinemasByCity", "/api/cinemas?city=&movieTitle="),
            Map.entry("/api/createCinema", "/api/cinemas"),
            Map.entry("/api/updateCinema", "/api/cinemas/{id}"),
            Map.entry("/api/deleteCinema", "/api/cinemas/{id}"),
            // Room
            Map.entry("/api/getRooms", "/api/rooms"),
            Map.entry("/api/getRoomById", "/api/rooms/{id}"),
            Map.entry("/api/createRoom", "/api/rooms"),
            Map.entry("/api/updateRoom", "/api/rooms/{id}"),
            Map.entry("/api/deleteRoom", "/api/rooms/{id}"),
            // Seat
            Map.entry("/api/getSeatsByRoomId", "/api/rooms/{roomId}/seats"),
            Map.entry("/api/getSeatById", "/api/seats/{id}"),
            Map.entry("/api/createSeat", "/api/rooms/{roomId}/seats"),
            Map.entry("/api/updateSeat", "/api/seats/{id}"),
            Map.entry("/api/deleteSeat", "/api/seats/{id}"),
            // Showtime
            Map.entry("/api/getShowtimes", "/api/showtimes"),
            Map.entry("/api/getShowtimeById", "/api/showtimes/{id}"),
            Map.entry("/api/searchShowtimes", "/api/showtimes"),
            Map.entry("/api/getSeatsByShowtime", "/api/showtimes/{showtimeId}/seats"),
            Map.entry("/api/holdSeats", "/api/showtimes/{showtimeId}/seat-holds"),
            Map.entry("/api/releaseSeats", "/api/showtimes/{showtimeId}/seat-holds"),
            Map.entry("/api/createShowtime", "/api/showtimes"),
            Map.entry("/api/updateShowtime", "/api/showtimes/{id}"),
            Map.entry("/api/deleteShowtime", "/api/showtimes/{id}"));

    private DeprecationSupport() {
    }

    static <T> ResponseEntity<T> deprecated(HttpServletRequest request, ResponseEntity<T> response) {
        String oldPath = request.getRequestURI();
        String method = request.getMethod();
        String successor = SUCCESSORS.getOrDefault(oldPath, "(khong ro)");

        log.warn("Goi endpoint legacy movie-service: {} {} -> dung {} thay the",
                method, oldPath, successor);

        HttpHeaders headers = new HttpHeaders();
        headers.putAll(response.getHeaders());

        String location = headers.getFirst(HttpHeaders.LOCATION);
        String linkTarget = location != null ? location : successor;
        headers.set(HttpHeaders.LINK, "<" + linkTarget + ">; rel=\"successor-version\"");
        headers.set("Deprecation", "true");

        return new ResponseEntity<>(response.getBody(), headers, response.getStatusCode());
    }
}
