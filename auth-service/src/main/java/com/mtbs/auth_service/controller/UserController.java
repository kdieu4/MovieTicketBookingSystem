package com.mtbs.auth_service.controller;

import com.mtbs.auth_service.domain.dto.request.UpdatePasswordRequest;
import com.mtbs.auth_service.domain.dto.response.ResponseData;
import com.mtbs.auth_service.domain.dto.response.UserResponse;
import com.mtbs.auth_service.service.AuthenticationService;
import com.mtbs.auth_service.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@Validated
@RequestMapping("/users")
public class UserController {

    private final UserService userService;
    private final AuthenticationService authenticationService;

    @GetMapping("/{userId}")
    public ResponseData<UserResponse> getUserDetail(@PathVariable Long userId) {
        UserResponse response = userService.findUserById(userId);
        return new ResponseData<>(HttpStatus.OK.value(), "Get user by id successfully", response);
    }

    /** Người dùng đang đăng nhập tự đổi mật khẩu của mình. */
    @PostMapping("/me/change-password")
    public ResponseData<String> changePassword(
            Authentication authentication,
            @Valid @RequestBody UpdatePasswordRequest request) {
        authenticationService.changeCurrentPassword(authentication.getName(), request);
        return new ResponseData<>(HttpStatus.OK.value(), "Đổi mật khẩu thành công.");
    }
}
