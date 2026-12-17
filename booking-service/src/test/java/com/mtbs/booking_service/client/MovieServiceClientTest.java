package com.mtbs.booking_service.client;

import com.mtbs.booking_service.domain.dto.response.SeatResponse;
import com.mtbs.booking_service.domain.dto.response.ShowtimeResponse;
import com.mtbs.booking_service.exception.InvalidSeatException;
import com.mtbs.booking_service.exception.ServiceUnavailableException;
import com.mtbs.booking_service.exception.ShowtimeNotFoundException;

import com.sun.net.httpserver.HttpServer;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.web.client.RestClient;

import java.io.IOException;
import java.io.OutputStream;
import java.math.BigDecimal;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.concurrent.atomic.AtomicReference;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

/**
 * Kiem tra MovieServiceClient goi dung URL RESTful moi cua movie-service.
 *
 * <p>Dung mot HTTP server nho trong JDK thay vi MockRestServiceServer: client tu dat
 * {@code requestFactory} de co timeout nen {@code MockRestServiceServer.bindTo(builder)}
 * khong chen duoc vao chuoi request. Server that cung khong can DB, Eureka hay
 * movie-service chay that, va kiem chung duoc ca method lan path.
 */
class MovieServiceClientTest {

    private HttpServer server;
    private MovieServiceClient client;

    private final AtomicReference<String> lastMethod = new AtomicReference<>();
    private final AtomicReference<String> lastPath = new AtomicReference<>();

    @BeforeEach
    void setUp() throws IOException {
        server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        server.createContext("/", exchange -> {
            String path = exchange.getRequestURI().getPath();
            lastMethod.set(exchange.getRequestMethod());
            lastPath.set(path);

            int status;
            String body;
            switch (path) {
                case "/api/showtimes/7" -> {
                    status = 200;
                    body = """
                            {"showtimeId":7,"movieId":2,"roomId":3,"basePrice":50000}
                            """;
                }
                case "/api/showtimes/7/seats" -> {
                    status = 200;
                    body = """
                            [{"id":1,"seatRow":"A","seatNumber":1,"seatType":"NORMAL"},
                             {"id":2,"seatRow":"A","seatNumber":2,"seatType":"VIP"}]
                            """;
                }
                case "/api/showtimes/404", "/api/showtimes/404/seats" -> {
                    status = 404;
                    body = "{}";
                }
                case "/api/movies/1" -> {
                    status = 200;
                    body = """
                            {"movieId":1,"title":"Inception","durationMinutes":148}
                            """;
                }
                default -> {
                    status = 500;
                    body = "{}";
                }
            }

            byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().add("Content-Type", "application/json");
            exchange.sendResponseHeaders(status, bytes.length);
            try (OutputStream out = exchange.getResponseBody()) {
                out.write(bytes);
            }
        });
        server.start();

        client = new MovieServiceClient(
                RestClient.builder(),
                "http://127.0.0.1:" + server.getAddress().getPort());
    }

    @AfterEach
    void tearDown() {
        server.stop(0);
    }

    @Test
    void getShowtimeByIdCallsRestfulShowtimeUrl() {
        ShowtimeResponse response = client.getShowtimeById(7L);

        assertThat(lastMethod.get()).isEqualTo("GET");
        assertThat(lastPath.get()).isEqualTo("/api/showtimes/7");
        assertThat(response).isNotNull();
        assertThat(response.getShowtimeId()).isEqualTo(7L);
        assertThat(response.getRoomId()).isEqualTo(3L);
        assertThat(response.getBasePrice()).isEqualByComparingTo(new BigDecimal("50000"));
    }

    @Test
    void getSeatsByShowtimeCallsRestfulSeatsUrl() {
        List<SeatResponse> seats = client.getSeatsByShowtime(7L);

        assertThat(lastMethod.get()).isEqualTo("GET");
        assertThat(lastPath.get()).isEqualTo("/api/showtimes/7/seats");
        assertThat(seats).hasSize(2);
        assertThat(seats.get(0).getId()).isEqualTo(1L);
        assertThat(seats.get(1).getSeatType()).isEqualTo("VIP");
    }

    @Test
    void getMovieByIdCallsRestfulMovieUrl() {
        var movie = client.getMovieById(1L);

        assertThat(lastMethod.get()).isEqualTo("GET");
        assertThat(lastPath.get()).isEqualTo("/api/movies/1");
        assertThat(movie).isNotNull();
        assertThat(movie.getTitle()).isEqualTo("Inception");
    }

    @Test
    void unknownShowtimeBecomesShowtimeNotFound() {
        assertThatThrownBy(() -> client.getShowtimeById(404L))
                .isInstanceOf(ShowtimeNotFoundException.class)
                .hasMessageContaining("404");
        assertThat(lastPath.get()).isEqualTo("/api/showtimes/404");
    }

    @Test
    void unknownShowtimeSeatsBecomesInvalidSeat() {
        assertThatThrownBy(() -> client.getSeatsByShowtime(404L))
                .isInstanceOf(InvalidSeatException.class);
        assertThat(lastPath.get()).isEqualTo("/api/showtimes/404/seats");
    }

    @Test
    void serverErrorBecomesServiceUnavailable() {
        assertThatThrownBy(() -> client.getShowtimeById(999L))
                .isInstanceOf(ServiceUnavailableException.class);
        assertThat(lastPath.get()).isEqualTo("/api/showtimes/999");
    }
}
