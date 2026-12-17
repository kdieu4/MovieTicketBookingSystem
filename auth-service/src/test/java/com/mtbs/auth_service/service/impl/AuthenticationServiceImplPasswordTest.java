package com.mtbs.auth_service.service.impl;

import com.mtbs.auth_service.domain.dto.request.UpdatePasswordRequest;
import com.mtbs.auth_service.domain.entity.User;
import com.mtbs.auth_service.exception.InvalidDataException;
import com.mtbs.auth_service.repository.UserRepository;
import com.mtbs.auth_service.service.JwtService;
import com.mtbs.auth_service.service.RedisTokenService;
import com.mtbs.auth_service.service.UserService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.client.RestClient;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthenticationServiceImplPasswordTest {

    @Mock UserService userService;
    @Mock UserRepository userRepository;
    @Mock AuthenticationManager authenticationManager;
    @Mock PasswordEncoder passwordEncoder;
    @Mock RedisTokenService redisTokenService;
    @Mock JwtService jwtService;
    @Mock StringRedisTemplate redisTemplate;
    @Mock RestClient userServiceRestClient;

    AuthenticationServiceImpl service;
    User user;

    @BeforeEach
    void setUp() {
        service = new AuthenticationServiceImpl(
                userService,
                userRepository,
                authenticationManager,
                passwordEncoder,
                redisTokenService,
                jwtService,
                redisTemplate,
                userServiceRestClient);
        user = User.builder()
                .userId(1L)
                .email("an@example.com")
                .password("old-hash")
                .build();
    }

    @Test
    void changesPasswordWhenCurrentPasswordMatches() {
        when(userService.getByEmail("an@example.com")).thenReturn(user);
        when(passwordEncoder.matches("OldPass123", "old-hash")).thenReturn(true);
        when(passwordEncoder.matches("NewPass123", "old-hash")).thenReturn(false);
        when(passwordEncoder.encode("NewPass123")).thenReturn("new-hash");

        service.changeCurrentPassword(
                "an@example.com",
                new UpdatePasswordRequest("OldPass123", "NewPass123", "NewPass123"));

        assertThat(user.getPassword()).isEqualTo("new-hash");
        verify(userService).saveUser(user);
    }

    @Test
    void rejectsWrongCurrentPassword() {
        when(userService.getByEmail("an@example.com")).thenReturn(user);
        when(passwordEncoder.matches("WrongPass123", "old-hash")).thenReturn(false);

        assertThatThrownBy(() -> service.changeCurrentPassword(
                "an@example.com",
                new UpdatePasswordRequest("WrongPass123", "NewPass123", "NewPass123")))
                .isInstanceOf(InvalidDataException.class)
                .hasMessageContaining("hiện tại");

        assertThat(user.getPassword()).isEqualTo("old-hash");
        verify(userService, never()).saveUser(user);
    }

    @Test
    void rejectsMismatchedConfirmation() {
        when(userService.getByEmail("an@example.com")).thenReturn(user);

        assertThatThrownBy(() -> service.changeCurrentPassword(
                "an@example.com",
                new UpdatePasswordRequest("OldPass123", "NewPass123", "OtherPass123")))
                .isInstanceOf(InvalidDataException.class)
                .hasMessageContaining("xác nhận");

        verify(userService, never()).saveUser(user);
    }

    @Test
    void rejectsNewPasswordEqualToCurrent() {
        when(userService.getByEmail("an@example.com")).thenReturn(user);
        when(passwordEncoder.matches("OldPass123", "old-hash")).thenReturn(true);

        assertThatThrownBy(() -> service.changeCurrentPassword(
                "an@example.com",
                new UpdatePasswordRequest("OldPass123", "OldPass123", "OldPass123")))
                .isInstanceOf(InvalidDataException.class)
                .hasMessageContaining("trùng");

        verify(userService, never()).saveUser(user);
    }
}
