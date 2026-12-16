package com.mtbs.movie_service.controller.legacy;

import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;

/**
 * Danh dau response cua endpoint cu la da bi thay the.
 *
 * <p>Tra them header {@code Deprecation: true} (RFC 9745) va {@code Link} tro toi
 * endpoint RESTful thay the (RFC 8288, {@code rel="successor-version"}). Khong doi
 * status code va body so voi truoc.
 */
final class DeprecationSupport {

    private DeprecationSupport() {
    }

    static <T> ResponseEntity<T> deprecated(ResponseEntity<T> response) {
        HttpHeaders headers = new HttpHeaders();
        headers.putAll(response.getHeaders());

        String location = headers.getFirst(HttpHeaders.LOCATION);
        if (location != null) {
            headers.set(HttpHeaders.LINK, "<" + location + ">; rel=\"successor-version\"");
        }
        headers.set("Deprecation", "true");

        return new ResponseEntity<>(response.getBody(), headers, response.getStatusCode());
    }
}
