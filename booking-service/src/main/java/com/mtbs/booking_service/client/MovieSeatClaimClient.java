package com.mtbs.booking_service.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.client.loadbalancer.LoadBalanced;
import org.springframework.stereotype.Component;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClient;
import com.mtbs.booking_service.exception.ServiceUnavailableException;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;

@Component
public class MovieSeatClaimClient {

    private final RestClient restClient;

    public MovieSeatClaimClient(
            @LoadBalanced RestClient.Builder loadBalancedBuilder,
            @Value("${movie-service.base-url}") String baseUrl) {
        this.restClient = loadBalancedBuilder.baseUrl(baseUrl).build();
    }

    public record ClaimRequest(Long bookingId, String sessionId, List<Long> seatIds) {}

    public record ClaimResult(List<Long> seatIds, OffsetDateTime holdUntil, BigDecimal amount) {}

    public ClaimResult claimSeats(
            Long showtimeId,
            Long bookingId,
            String sessionId,
            List<Long> seatIds) {
        try {
            return restClient.post()
                    .uri(
                            "/api/internal/showtimes/{id}/seat-claims",
                            showtimeId)
                    .body(new ClaimRequest(
                            bookingId,
                            sessionId,
                            seatIds))
                    .retrieve()
                    .body(ClaimResult.class);
        } catch (ResourceAccessException ex) {
            // Không có instance movie-service nào trong Eureka / không kết nối được
            throw new ServiceUnavailableException(
                    "Movie Service không phản hồi hoặc timeout");
        }
    }

    public void releaseClaim(
            Long showtimeId,
            Long bookingId,
            List<Long> seatIds) {
        restClient.method(
                org.springframework.http.HttpMethod.DELETE)
                .uri(
                        "/api/internal/showtimes/{id}/seat-claims/{bookingId}",
                        showtimeId,
                        bookingId)
                .body(seatIds)
                .retrieve()
                .toBodilessEntity();
    }
}