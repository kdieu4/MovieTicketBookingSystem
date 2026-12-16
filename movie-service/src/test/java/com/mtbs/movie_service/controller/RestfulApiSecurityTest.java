package com.mtbs.movie_service.controller;

import com.mtbs.movie_service.configuration.SecurityConfig;
import com.mtbs.movie_service.controller.legacy.LegacyCinemaController;
import com.mtbs.movie_service.controller.legacy.LegacyGenreController;
import com.mtbs.movie_service.controller.legacy.LegacyMovieController;
import com.mtbs.movie_service.controller.legacy.LegacyRoomController;
import com.mtbs.movie_service.controller.legacy.LegacySeatController;
import com.mtbs.movie_service.controller.legacy.LegacyShowtimeController;
import com.mtbs.movie_service.domain.dto.response.CinemaResponse;
import com.mtbs.movie_service.domain.dto.response.GenreResponse;
import com.mtbs.movie_service.domain.dto.response.MovieResponse;
import com.mtbs.movie_service.domain.dto.response.RoomResponse;
import com.mtbs.movie_service.domain.dto.response.SeatActionResponse;
import com.mtbs.movie_service.domain.dto.response.SeatResponse;
import com.mtbs.movie_service.domain.dto.response.ShowtimeResponse;
import com.mtbs.movie_service.service.CinemaService;
import com.mtbs.movie_service.service.GenreService;
import com.mtbs.movie_service.service.MovieService;
import com.mtbs.movie_service.service.RoomService;
import com.mtbs.movie_service.service.SeatService;
import com.mtbs.movie_service.service.ShowtimeService;
import com.mtbs.movie_service.service.TmdbService;
import com.mtbs.movie_service.service.impl.ShowtimeServiceImpl;

import com.nimbusds.jose.JWSAlgorithm;
import com.nimbusds.jose.JWSHeader;
import com.nimbusds.jose.crypto.MACSigner;
import com.nimbusds.jwt.JWTClaimsSet;
import com.nimbusds.jwt.SignedJWT;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.util.Base64;
import java.util.Date;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertAll;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.request;

/**
 * Kiem tra ma tran (role, method, path) cua cac endpoint RESTful.
 *
 * <p>Dung MockMvc + SecurityConfig that, JWT that duoc ky bang cung key voi
 * {@code jwt.secretKey}, khong can database. Bon muc quyen: khach chua dang nhap
 * (401), USER (403 voi endpoint quan tri), STAFF, ADMIN.
 */
@WebMvcTest(controllers = {
        MovieController.class,
        GenreController.class,
        CinemaController.class,
        RoomController.class,
        SeatController.class,
        ShowtimeController.class,
        InternalSeatClaimController.class,
        LegacyMovieController.class,
        LegacyGenreController.class,
        LegacyCinemaController.class,
        LegacyRoomController.class,
        LegacySeatController.class,
        LegacyShowtimeController.class
})
@Import(SecurityConfig.class)
@TestPropertySource(properties = {
        "jwt.secretKey=" + RestfulApiSecurityTest.JWT_SECRET,
        "app.internal-api-key=" + RestfulApiSecurityTest.INTERNAL_API_KEY
})
class RestfulApiSecurityTest {

    static final String JWT_SECRET = "bXRicy1tb3ZpZS1zZXJ2aWNlLXRlc3Qtc2VjcmV0LTMyYg==";
    static final String INTERNAL_API_KEY = "test-internal-key";

    private static final String MOVIE_BODY = """
            {"title":"Phim Test"}""";
    private static final String GENRE_BODY = """
            {"name":"Hành động"}""";
    private static final String CINEMA_BODY = """
            {"name":"Rạp 1","address":"1 Đường Láng","city":"Hà Nội"}""";
    private static final String ROOM_BODY = """
            {"cinemaId":1,"name":"Phòng 1","totalSeats":50,"roomType":"TWO_D"}""";
    private static final String SEAT_BODY = """
            {"roomId":1,"seatRow":"A","seatNumber":1,"seatType":"NORMAL"}""";
    private static final String SHOWTIME_BODY = """
            {"movieId":1,"roomId":1,"startTime":"2030-01-01T10:00:00+07:00",
             "endTime":"2030-01-01T12:00:00+07:00","basePrice":50000,"status":"SCHEDULED"}""";
    private static final String SEAT_ACTION_BODY = """
            {"sessionId":"sess-1","seatIds":[1,2]}""";

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private MovieService movieService;
    @MockitoBean
    private TmdbService tmdbService;
    @MockitoBean
    private GenreService genreService;
    @MockitoBean
    private CinemaService cinemaService;
    @MockitoBean
    private RoomService roomService;
    @MockitoBean
    private SeatService seatService;
    /**
     * Mock cua lop impl thoa man ca hai kieu inject: {@link ShowtimeService} (cho
     * ShowtimeController) va {@link ShowtimeServiceImpl} (cho InternalSeatClaimController).
     */
    @MockitoBean
    private ShowtimeServiceImpl showtimeService;

    @BeforeEach
    void stubServices() {
        MovieResponse movie = new MovieResponse(1L, "Phim Test", null, null, null, null, null, null,
                null, null, null, null, List.of(), null, null, null, null);
        GenreResponse genre = new GenreResponse(1L, "Hành động");
        CinemaResponse cinema = new CinemaResponse(1L, "Rạp 1", "1 Đường Láng", "Hà Nội", null, null, null);
        RoomResponse room = new RoomResponse(1L, 1L, "Phòng 1", (short) 50, null, null, null);
        SeatResponse seat = new SeatResponse(1L, "A", (short) 1, null);
        SeatActionResponse seatAction = new SeatActionResponse(List.of(1L, 2L), null);
        ShowtimeResponse showtime = new ShowtimeResponse(1L, 1L, 1L, "Phòng 1", null, 1L, "Rạp 1",
                null, null, null, null, null, null);

        when(movieService.searchMovies(any(), any(), any())).thenReturn(List.of(movie));
        when(movieService.getMovieTitles(any())).thenReturn(List.of("Phim Test"));
        when(movieService.searchByKeyword(anyString(), anyInt())).thenReturn(List.of(movie));
        when(movieService.getMovieById(anyLong())).thenReturn(movie);
        when(movieService.createMovie(any())).thenReturn(movie);
        when(movieService.updateMovie(anyLong(), any())).thenReturn(movie);
        when(tmdbService.getReviews(anyLong())).thenReturn(List.of());

        when(genreService.getAllGenres()).thenReturn(List.of(genre));
        when(genreService.getGenreById(anyLong())).thenReturn(genre);
        when(genreService.createGenre(any())).thenReturn(genre);
        when(genreService.updateGenre(anyLong(), any())).thenReturn(genre);

        when(cinemaService.getAllCinemas()).thenReturn(List.of(cinema));
        when(cinemaService.getCinemasByCity(anyString(), any())).thenReturn(List.of(cinema));
        when(cinemaService.getAllCities()).thenReturn(List.of("Hà Nội"));
        when(cinemaService.getCinemaById(anyLong())).thenReturn(cinema);
        when(cinemaService.createCinema(any())).thenReturn(cinema);
        when(cinemaService.updateCinema(anyLong(), any())).thenReturn(cinema);

        when(roomService.getAllRooms()).thenReturn(List.of(room));
        when(roomService.getRoomsByCinemaId(anyLong())).thenReturn(List.of(room));
        when(roomService.getRoomById(anyLong())).thenReturn(room);
        when(roomService.createRoom(any())).thenReturn(room);
        when(roomService.updateRoom(anyLong(), any())).thenReturn(room);

        when(seatService.getSeatsByRoomId(anyLong())).thenReturn(List.of(seat));
        when(seatService.getSeatById(anyLong())).thenReturn(seat);
        when(seatService.createSeat(any())).thenReturn(seat);
        when(seatService.updateSeat(anyLong(), any())).thenReturn(seat);

        when(showtimeService.getAllShowtimes()).thenReturn(List.of());
        when(showtimeService.getShowtimesByMovieId(anyLong())).thenReturn(List.of());
        when(showtimeService.searchShowtimes(anyString(), any(), any(), any())).thenReturn(List.of());
        when(showtimeService.getShowtimeById(anyLong())).thenReturn(showtime);
        when(showtimeService.getSeatsByShowtime(anyLong(), any())).thenReturn(List.of());
        when(showtimeService.holdSeats(anyLong(), any())).thenReturn(seatAction);
        when(showtimeService.releaseSeats(anyLong(), any())).thenReturn(seatAction);
        when(showtimeService.createShowtime(any())).thenReturn(showtime);
        when(showtimeService.updateShowtime(anyLong(), any())).thenReturn(showtime);

        when(showtimeService.confirmSeats(anyLong(), any())).thenReturn(seatAction);
    }

    /** Mot dong trong ma tran quyen. */
    private record Case(String name, HttpMethod method, String path, String body,
            HttpStatus anonymous, HttpStatus user, HttpStatus staff, HttpStatus admin) {
    }

    private static Case publicGet(String path) {
        return new Case("GET " + path, HttpMethod.GET, path, null,
                HttpStatus.OK, HttpStatus.OK, HttpStatus.OK, HttpStatus.OK);
    }

    private static Case publicWrite(String name, HttpMethod method, String path, String body, HttpStatus ok) {
        return new Case(name, method, path, body, ok, ok, ok, ok);
    }

    private static Case adminOnly(String name, HttpMethod method, String path, String body, HttpStatus ok) {
        return new Case(name, method, path, body,
                HttpStatus.UNAUTHORIZED, HttpStatus.FORBIDDEN, HttpStatus.FORBIDDEN, ok);
    }

    private static Case staffOrAdmin(String name, HttpMethod method, String path, String body, HttpStatus ok) {
        return new Case(name, method, path, body,
                HttpStatus.UNAUTHORIZED, HttpStatus.FORBIDDEN, ok, ok);
    }

    private static List<Case> cases() {
        return List.of(
                // --- Movie ---
                publicGet("/api/movies"),
                publicGet("/api/movies/titles"),
                publicGet("/api/movies/search?q=test"),
                publicGet("/api/movies/1"),
                publicGet("/api/movies/1/reviews"),
                adminOnly("POST /api/movies", HttpMethod.POST, "/api/movies", MOVIE_BODY, HttpStatus.CREATED),
                adminOnly("PUT /api/movies/1", HttpMethod.PUT, "/api/movies/1", MOVIE_BODY, HttpStatus.OK),
                adminOnly("DELETE /api/movies/1", HttpMethod.DELETE, "/api/movies/1", null, HttpStatus.NO_CONTENT),
                // --- Genre ---
                publicGet("/api/genres"),
                publicGet("/api/genres/1"),
                adminOnly("POST /api/genres", HttpMethod.POST, "/api/genres", GENRE_BODY, HttpStatus.CREATED),
                adminOnly("PUT /api/genres/1", HttpMethod.PUT, "/api/genres/1", GENRE_BODY, HttpStatus.OK),
                adminOnly("DELETE /api/genres/1", HttpMethod.DELETE, "/api/genres/1", null, HttpStatus.NO_CONTENT),
                // --- Cinema ---
                publicGet("/api/cinemas"),
                publicGet("/api/cinemas?city=H%C3%A0%20N%E1%BB%99i"),
                publicGet("/api/cinemas/cities"),
                publicGet("/api/cinemas/1"),
                adminOnly("POST /api/cinemas", HttpMethod.POST, "/api/cinemas", CINEMA_BODY, HttpStatus.CREATED),
                adminOnly("PUT /api/cinemas/1", HttpMethod.PUT, "/api/cinemas/1", CINEMA_BODY, HttpStatus.OK),
                adminOnly("DELETE /api/cinemas/1", HttpMethod.DELETE, "/api/cinemas/1", null, HttpStatus.NO_CONTENT),
                // --- Room ---
                publicGet("/api/rooms"),
                publicGet("/api/rooms?cinemaId=1"),
                publicGet("/api/rooms/1"),
                adminOnly("POST /api/rooms", HttpMethod.POST, "/api/rooms", ROOM_BODY, HttpStatus.CREATED),
                adminOnly("PUT /api/rooms/1", HttpMethod.PUT, "/api/rooms/1", ROOM_BODY, HttpStatus.OK),
                adminOnly("DELETE /api/rooms/1", HttpMethod.DELETE, "/api/rooms/1", null, HttpStatus.NO_CONTENT),
                // --- Seat ---
                publicGet("/api/rooms/1/seats"),
                publicGet("/api/seats/1"),
                adminOnly("POST /api/rooms/1/seats", HttpMethod.POST, "/api/rooms/1/seats", SEAT_BODY,
                        HttpStatus.CREATED),
                adminOnly("PUT /api/seats/1", HttpMethod.PUT, "/api/seats/1", SEAT_BODY, HttpStatus.OK),
                adminOnly("DELETE /api/seats/1", HttpMethod.DELETE, "/api/seats/1", null, HttpStatus.NO_CONTENT),
                // --- Showtime ---
                publicGet("/api/showtimes"),
                publicGet("/api/showtimes?movieId=1"),
                publicGet("/api/showtimes?city=H%C3%A0%20N%E1%BB%99i"),
                publicGet("/api/showtimes/1"),
                publicGet("/api/showtimes/1/seats"),
                publicWrite("POST /api/showtimes/1/seat-holds", HttpMethod.POST,
                        "/api/showtimes/1/seat-holds", SEAT_ACTION_BODY, HttpStatus.CREATED),
                publicWrite("DELETE /api/showtimes/1/seat-holds", HttpMethod.DELETE,
                        "/api/showtimes/1/seat-holds?seatIds=1,2&sessionId=sess-1", null, HttpStatus.NO_CONTENT),
                staffOrAdmin("POST /api/showtimes", HttpMethod.POST, "/api/showtimes", SHOWTIME_BODY,
                        HttpStatus.CREATED),
                staffOrAdmin("PUT /api/showtimes/1", HttpMethod.PUT, "/api/showtimes/1", SHOWTIME_BODY,
                        HttpStatus.OK),
                staffOrAdmin("DELETE /api/showtimes/1", HttpMethod.DELETE, "/api/showtimes/1", null,
                        HttpStatus.NO_CONTENT));
    }

    @Test
    void restfulEndpointsFollowRoleMatrix() {
        assertAll(cases().stream().map(testCase -> () -> {
            assertStatus(testCase.name() + " [anonymous]", testCase, null, testCase.anonymous());
            assertStatus(testCase.name() + " [USER]", testCase, token("ROLE_USER"), testCase.user());
            assertStatus(testCase.name() + " [STAFF]", testCase, token("ROLE_STAFF"), testCase.staff());
            assertStatus(testCase.name() + " [ADMIN]", testCase, token("ROLE_ADMIN"), testCase.admin());
        }));
    }

    @Test
    void internalSeatConfirmationRequiresInternalApiKey() {
        String path = "/api/internal/showtimes/1/seat-confirmations";
        String body = """
                {"sessionId":"booking:1","seatIds":[1,2]}""";

        assertAll(
                () -> assertEquals(HttpStatus.OK.value(),
                        perform(HttpMethod.POST, path, body, null, INTERNAL_API_KEY).getResponse().getStatus(),
                        "co X-Internal-Api-Key dung phai goi duoc, khong can JWT"),
                () -> assertEquals(HttpStatus.UNAUTHORIZED.value(),
                        perform(HttpMethod.POST, path, body, null, null).getResponse().getStatus(),
                        "thieu key phai bi tu choi"),
                () -> assertEquals(HttpStatus.UNAUTHORIZED.value(),
                        perform(HttpMethod.POST, path, body, null, "sai-key").getResponse().getStatus(),
                        "sai key phai bi tu choi"));
    }

    @Test
    void legacyEndpointsStillWorkAndAreMarkedDeprecated() throws Exception {
        MvcResult result = mockMvc.perform(request(HttpMethod.GET, "/api/getGenres")).andReturn();

        assertEquals(HttpStatus.OK.value(), result.getResponse().getStatus());
        assertEquals("true", result.getResponse().getHeader("Deprecation"));
        // Link tro toi endpoint thay the, lay tu bang alias trong DeprecationSupport.
        assertEquals("</api/genres>; rel=\"successor-version\"",
                result.getResponse().getHeader(HttpHeaders.LINK));
    }

    @Test
    void legacyEndpointsKeepTheirRoleRules() {
        assertAll(
                () -> assertEquals(HttpStatus.OK.value(),
                        perform(HttpMethod.GET, "/api/getMovies", null, null, null).getResponse().getStatus()),
                () -> assertEquals(HttpStatus.UNAUTHORIZED.value(),
                        perform(HttpMethod.POST, "/api/createMovie", MOVIE_BODY, null, null)
                                .getResponse().getStatus()),
                () -> assertEquals(HttpStatus.FORBIDDEN.value(),
                        perform(HttpMethod.POST, "/api/createMovie", MOVIE_BODY, token("ROLE_USER"), null)
                                .getResponse().getStatus()),
                () -> assertEquals(HttpStatus.CREATED.value(),
                        perform(HttpMethod.POST, "/api/createMovie", MOVIE_BODY, token("ROLE_ADMIN"), null)
                                .getResponse().getStatus()));
    }

    @Test
    void legacyShowtimeEndpointsKeepOldShapeAndStatus() {
        assertAll(
                () -> assertLegacyOk(HttpMethod.GET, "/api/getShowtimes", null, null),
                () -> assertLegacyOk(HttpMethod.GET, "/api/getShowtimeById?id=1", null, null),
                () -> assertLegacyOk(HttpMethod.GET, "/api/searchShowtimes?city=H%C3%A0%20N%E1%BB%99i", null, null),
                () -> assertLegacyOk(HttpMethod.GET, "/api/getSeatsByShowtime?showtimeId=1", null, null),
                () -> assertLegacyOk(HttpMethod.POST, "/api/holdSeats?showtimeId=1", SEAT_ACTION_BODY, null),
                () -> assertLegacyOk(HttpMethod.POST, "/api/releaseSeats?showtimeId=1", SEAT_ACTION_BODY, null));
    }

    /**
     * {@code POST /api/confirmSeats} da bi xoa: khong con duong cong khai nao chot duoc ghe.
     * An danh goi vao chi con bi chan 401 vi khong con luat permitAll trong SecurityConfig.
     */
    @Test
    void publicConfirmSeatsIsGone() {
        MvcResult anonymous = perform(HttpMethod.POST, "/api/confirmSeats?showtimeId=1",
                SEAT_ACTION_BODY, null, null);
        MvcResult admin = perform(HttpMethod.POST, "/api/confirmSeats?showtimeId=1",
                SEAT_ACTION_BODY, token("ROLE_ADMIN"), null);

        assertAll(
                () -> assertEquals(HttpStatus.UNAUTHORIZED.value(), anonymous.getResponse().getStatus(),
                        "an danh khong con goi duoc /api/confirmSeats"),
                () -> assertEquals(HttpStatus.NOT_FOUND.value(), admin.getResponse().getStatus(),
                        "endpoint da bi xoa khoi controller"));
    }

    /** Goi sai HTTP method: 405 + header Allow liet ke method duoc phep. */
    @Test
    void wrongMethodReturns405WithAllowHeader() {
        MvcResult movie = perform(HttpMethod.PATCH, "/api/movies/1", null, token("ROLE_ADMIN"), null);
        MvcResult seatHolds = perform(HttpMethod.PATCH, "/api/showtimes/1/seat-holds", null,
                token("ROLE_USER"), null);

        String movieAllow = movie.getResponse().getHeader(HttpHeaders.ALLOW);
        String holdsAllow = seatHolds.getResponse().getHeader(HttpHeaders.ALLOW);

        assertAll(
                () -> assertEquals(HttpStatus.METHOD_NOT_ALLOWED.value(), movie.getResponse().getStatus(),
                        "PATCH /api/movies/1"),
                () -> org.junit.jupiter.api.Assertions.assertNotNull(movieAllow, "phai co header Allow"),
                () -> org.junit.jupiter.api.Assertions.assertTrue(
                        movieAllow.contains("GET") && movieAllow.contains("PUT")
                                && movieAllow.contains("DELETE"),
                        "Allow cua /api/movies/1: " + movieAllow),
                () -> assertEquals(HttpStatus.METHOD_NOT_ALLOWED.value(), seatHolds.getResponse().getStatus(),
                        "PATCH /api/showtimes/1/seat-holds"),
                () -> org.junit.jupiter.api.Assertions.assertNotNull(holdsAllow, "phai co header Allow"),
                () -> org.junit.jupiter.api.Assertions.assertTrue(
                        holdsAllow.contains("POST") && holdsAllow.contains("DELETE"),
                        "Allow cua seat-holds: " + holdsAllow));
    }

    /** Id sai kieu hoac thieu query bat buoc: 400 (khong phai 500). */
    @Test
    void invalidPathIdAndMissingQueryReturn400() {
        MvcResult badId = perform(HttpMethod.GET, "/api/movies/abc", null, null, null);
        MvcResult missingSessionId = perform(HttpMethod.DELETE,
                "/api/showtimes/1/seat-holds?seatIds=1", null, null, null);
        MvcResult missingKeyword = perform(HttpMethod.GET, "/api/movies/search", null, null, null);

        assertAll(
                () -> assertEquals(HttpStatus.BAD_REQUEST.value(), badId.getResponse().getStatus(),
                        "GET /api/movies/abc"),
                () -> assertEquals(HttpStatus.BAD_REQUEST.value(), missingSessionId.getResponse().getStatus(),
                        "thieu sessionId"),
                () -> assertEquals(HttpStatus.BAD_REQUEST.value(), missingKeyword.getResponse().getStatus(),
                        "thieu q"));
    }

    /** Content-Type khong ho tro (text/plain): 415. */
    @Test
    void unsupportedMediaTypeReturns415() throws Exception {
        MvcResult result = mockMvc.perform(request(HttpMethod.POST, "/api/movies")
                .contentType(MediaType.TEXT_PLAIN)
                .content("title=Phim")
                .header(HttpHeaders.AUTHORIZATION, token("ROLE_ADMIN")))
                .andReturn();

        assertEquals(HttpStatus.UNSUPPORTED_MEDIA_TYPE.value(), result.getResponse().getStatus());
    }

    /** Duong dan khong ton tai phai la 404 (khong bi handler Exception.class bien thanh 500). */
    @Test
    void unknownPathReturnsNotFoundWithErrorBody() throws Exception {
        // Can JWT vi "anyRequest().authenticated()" chan khach an danh truoc khi toi dispatcher.
        MvcResult result = mockMvc.perform(request(HttpMethod.GET, "/api/khong-ton-tai")
                .header(HttpHeaders.AUTHORIZATION, token("ROLE_USER")))
                .andReturn();

        assertEquals(HttpStatus.NOT_FOUND.value(), result.getResponse().getStatus());
        assertEquals(MediaType.APPLICATION_JSON_VALUE, result.getResponse().getContentType());
        String body = result.getResponse().getContentAsString();
        org.junit.jupiter.api.Assertions.assertTrue(
                body.contains("\"status\":404") && body.contains("Không tìm thấy đường dẫn yêu cầu"),
                "body loi phai la ErrorResponse 404, nhan duoc: " + body);
    }

    private void assertLegacyOk(HttpMethod method, String path, String body, String authorization) {
        MvcResult result = perform(method, path, body, authorization, null);
        assertEquals(HttpStatus.OK.value(), result.getResponse().getStatus(), method + " " + path);
        assertEquals("true", result.getResponse().getHeader("Deprecation"), method + " " + path);
    }

    @Test
    void legacyCreateReturnsDeprecationAndLocation() throws Exception {
        MvcResult result = mockMvc.perform(request(HttpMethod.POST, "/api/createMovie")
                .contentType(MediaType.APPLICATION_JSON)
                .content(MOVIE_BODY)
                .header(HttpHeaders.AUTHORIZATION, token("ROLE_ADMIN")))
                .andReturn();

        assertEquals(HttpStatus.CREATED.value(), result.getResponse().getStatus());
        assertEquals("/api/movies/1", result.getResponse().getHeader(HttpHeaders.LOCATION));
        assertEquals("true", result.getResponse().getHeader("Deprecation"));
        assertEquals("</api/movies/1>; rel=\"successor-version\"",
                result.getResponse().getHeader(HttpHeaders.LINK));
    }

    private void assertStatus(String name, Case testCase, String authorization, HttpStatus expected) {
        MvcResult result = perform(testCase.method(), testCase.path(), testCase.body(), authorization, null);
        assertEquals(expected.value(), result.getResponse().getStatus(), name);
    }

    private MvcResult perform(HttpMethod method, String path, String body, String authorization,
            String internalKey) {
        try {
            var builder = request(method, path);
            if (body != null) {
                builder = builder.contentType(MediaType.APPLICATION_JSON).content(body);
            }
            if (authorization != null) {
                builder = builder.header(HttpHeaders.AUTHORIZATION, authorization);
            }
            if (internalKey != null) {
                builder = builder.header("X-Internal-Api-Key", internalKey);
            }
            return mockMvc.perform(builder).andReturn();
        } catch (Exception ex) {
            throw new IllegalStateException("Goi " + method + " " + path + " that bai", ex);
        }
    }

    /** Ky JWT that bang dung key cua SecurityConfig de di qua oauth2ResourceServer. */
    private String token(String... roles) {
        try {
            MACSigner signer = new MACSigner(Base64.getDecoder().decode(JWT_SECRET));
            JWTClaimsSet claims = new JWTClaimsSet.Builder()
                    .subject("test@example.com")
                    .claim("roles", List.of(roles))
                    .expirationTime(new Date(System.currentTimeMillis() + 300_000))
                    .build();
            SignedJWT jwt = new SignedJWT(new JWSHeader(JWSAlgorithm.HS256), claims);
            jwt.sign(signer);
            return "Bearer " + jwt.serialize();
        } catch (Exception ex) {
            throw new IllegalStateException("Khong ky duoc JWT test", ex);
        }
    }
}
