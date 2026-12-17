package com.mtbs.booking_service.domain.dto.response;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class MovieResponse {
    private Long movieId;
    private String title;
    private Short durationMinutes;
}
