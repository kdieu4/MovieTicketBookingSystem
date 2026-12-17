package com.mtbs.booking_service.mail;

import com.mtbs.booking_service.client.MovieServiceClient;
import com.mtbs.booking_service.client.UserServiceClient;
import com.mtbs.booking_service.domain.entity.Booking;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.mail.javamail.JavaMailSender;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verifyNoInteractions;

class BookingConfirmationMailerTest {

    private JavaMailSender mailSender;
    private UserServiceClient userServiceClient;
    private MovieServiceClient movieServiceClient;
    private BookingConfirmationMailer mailer;
    private Booking booking;
    private BookingConfirmationMailer.TicketDetails details;

    @BeforeEach
    void setUp() {
        mailSender = mock(JavaMailSender.class);
        userServiceClient = mock(UserServiceClient.class);
        movieServiceClient = mock(MovieServiceClient.class);
        mailer = new BookingConfirmationMailer(
                mailSender,
                userServiceClient,
                movieServiceClient,
                "sender@example.com");

        booking = new Booking();
        booking.setBookingId(12L);
        booking.setBookingCode("BK-ABC12345");
        booking.setShowtimeId(7L);
        booking.setAmount(100000);

        details = new BookingConfirmationMailer.TicketDetails(
                "Inception",
                "CGV Vincom Bà Triệu",
                "191 Bà Triệu, Hà Nội",
                "Phòng 1",
                "15:30 ngày 15/11/2026",
                "A1, A2");
    }

    @Test
    void htmlEscapesUserInputAndShowsTicketDetails() {
        String html = mailer.buildHtml("<script>alert(1)</script>", booking, details);

        assertThat(html)
                .contains("Inception")
                .contains("CGV Vincom Bà Triệu")
                .contains("191 Bà Triệu, Hà Nội")
                .contains("Phòng 1")
                .contains("15:30 ngày 15/11/2026")
                .contains("A1, A2")
                .contains("BK-ABC12345")
                .contains("100.000 ₫")
                .contains("Seenema")
                .doesNotContain("MTBS")
                .doesNotContain("Xem vé của tôi")
                .contains("&lt;script&gt;alert(1)&lt;/script&gt;")
                .doesNotContain("<script>");
    }

    @Test
    void textHasSameFactsAsHtml() {
        String text = mailer.buildText("Nguyen Van An", booking, details);

        assertThat(text)
                .contains("Nguyen Van An")
                .contains("Inception")
                .contains("CGV Vincom Bà Triệu")
                .contains("191 Bà Triệu, Hà Nội")
                .contains("Phòng 1")
                .contains("15:30 ngày 15/11/2026")
                .contains("A1, A2")
                .contains("BK-ABC12345")
                .contains("100.000 ₫")
                .contains("Seenema")
                .doesNotContain("MTBS")
                .doesNotContain("Xem vé của tôi");
    }

    @Test
    void skipsSendingWhenFromAddressIsNotConfigured() {
        BookingConfirmationMailer unconfigured = new BookingConfirmationMailer(
                mailSender,
                userServiceClient,
                movieServiceClient,
                "");

        unconfigured.sendBookingConfirmation(booking, List.of(1L, 2L));

        verifyNoInteractions(mailSender, userServiceClient, movieServiceClient);
    }
}
