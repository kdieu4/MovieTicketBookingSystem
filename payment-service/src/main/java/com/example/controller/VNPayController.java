package com.example.controller;

import com.example.base.ApiResponse;
import com.example.base.RestApiV1;
import com.example.client.BookingOwnershipClient;
import com.example.config.VNPayProperties;
import com.example.domain.dto.request.VNPayRequest;
import com.example.service.impl.VNPayService;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.util.UriComponentsBuilder;

import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.time.OffsetDateTime;
import java.util.Map;

@RequiredArgsConstructor
@RestApiV1
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@Slf4j
public class VNPayController {
    private final VNPayService vnPayService;
    private final VNPayProperties vnPayProperties;
    private final BookingOwnershipClient bookingOwnershipClient;

    @PostMapping("/vnpay")
    public ResponseEntity<Map<String, String>> createPayment(
            @RequestBody VNPayRequest request,
            @RequestHeader(HttpHeaders.AUTHORIZATION) String authorization) {

        var booking = bookingOwnershipClient.assertOwned(request.bookingId(), authorization);
        if (booking.status() != null && !"PENDING".equals(booking.status())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Vé này không còn ở trạng thái chờ thanh toán.");
        }
        if (booking.holdUntil() != null && !booking.holdUntil().isAfter(OffsetDateTime.now())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Đã hết thời gian giữ chỗ. Vui lòng đặt lại vé để giữ ghế mới.");
        }

        String payUrl = vnPayService.createPaymentUrl(request.bookingId());
        return ResponseEntity.ok(Map.of("payUrl", payUrl));
    }

    // @GetMapping("/vnpay/return")
    // public ResponseEntity<?> paymentReturn(@RequestParam Map<String, String>
    // params) {
    // return ResponseEntity.ok(vnPayService.handleReturn(params));
    // }

    @GetMapping("/vnpay/return")
    public ResponseEntity<Void> paymentReturn(@RequestParam Map<String, String> params) {

        Map<String, String> result = vnPayService.handleReturn(params);

        String url = UriComponentsBuilder
                .fromUriString(vnPayProperties.frontendReturnUrl())
                .queryParam("status", result.get("status"))
                .queryParam("txnRef", params.getOrDefault("vnp_TxnRef", ""))
                .build()
                .encode()
                .toUriString();

        return ResponseEntity.status(HttpStatus.FOUND)
                .location(URI.create(url))
                .build();
    }

    @GetMapping("/vnpay/ipn")
    public ResponseEntity<?> paymentIpn(
            @RequestParam Map<String, String> params) {
        log.info("Received VNPay IPN: txnRef={}",
                params.get("vnp_TxnRef"));
        return ResponseEntity.ok(vnPayService.handleIpn(params));
    }
}
