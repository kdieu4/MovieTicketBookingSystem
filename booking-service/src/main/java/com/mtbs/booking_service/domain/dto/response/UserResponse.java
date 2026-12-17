package com.mtbs.booking_service.domain.dto.response;

import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class UserResponse {
    private Long id;
    private String fullName;
    private String email;
}
