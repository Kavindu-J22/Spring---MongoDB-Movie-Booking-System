package com.moviebooking.controller;

import com.moviebooking.dto.*;
import com.moviebooking.model.Booking;
import com.moviebooking.model.Ticket;
import com.moviebooking.security.UserPrincipal;
import com.moviebooking.service.BookingService;
import com.moviebooking.service.PaymentService;
import com.moviebooking.service.TicketService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @Autowired
    private PaymentService paymentService;

    @Autowired
    private TicketService ticketService;

    @GetMapping("/my-bookings")
    public ResponseEntity<List<Booking>> getUserBookings(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        List<Booking> bookings = bookingService.getUserBookings(userPrincipal.getId());
        return ResponseEntity.ok(bookings);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Booking> getBookingById(@PathVariable String id, Authentication authentication) {
        Optional<Booking> booking = bookingService.getBookingById(id);
        if (booking.isPresent()) {
            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            // Check if booking belongs to the authenticated user
            if (booking.get().getUserId().equals(userPrincipal.getId())) {
                return ResponseEntity.ok(booking.get());
            } else {
                return ResponseEntity.forbidden().build();
            }
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/showtimes/{showtimeId}/seats")
    public ResponseEntity<SeatAvailabilityResponse> getSeatAvailability(@PathVariable String showtimeId) {
        SeatAvailabilityResponse availability = bookingService.getSeatAvailability(showtimeId);
        if (availability != null) {
            return ResponseEntity.ok(availability);
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<?> createBooking(@Valid @RequestBody BookingRequest bookingRequest, 
                                         Authentication authentication) {
        try {
            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            Booking booking = bookingService.createBooking(
                    userPrincipal.getId(), 
                    bookingRequest.getShowtimeId(), 
                    bookingRequest.getSeatNumbers()
            );
            return ResponseEntity.ok(booking);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    @PostMapping("/{id}/pay")
    public ResponseEntity<?> processPayment(@PathVariable String id, 
                                          @Valid @RequestBody PaymentRequest paymentRequest,
                                          Authentication authentication) {
        // Verify booking belongs to user
        Optional<Booking> bookingOpt = bookingService.getBookingById(id);
        if (bookingOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        if (!bookingOpt.get().getUserId().equals(userPrincipal.getId())) {
            return ResponseEntity.forbidden().build();
        }

        PaymentResponse paymentResponse = paymentService.processPayment(id, paymentRequest);
        
        // If payment is successful, generate ticket
        if (paymentResponse.getStatus().name().equals("SUCCESS")) {
            ticketService.generateTicket(id);
        }

        return ResponseEntity.ok(paymentResponse);
    }

    @GetMapping("/{id}/ticket")
    public ResponseEntity<Ticket> getTicket(@PathVariable String id, Authentication authentication) {
        // Verify booking belongs to user
        Optional<Booking> bookingOpt = bookingService.getBookingById(id);
        if (bookingOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        if (!bookingOpt.get().getUserId().equals(userPrincipal.getId())) {
            return ResponseEntity.forbidden().build();
        }

        Optional<Ticket> ticket = ticketService.getTicketByBookingId(id);
        return ticket.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> cancelBooking(@PathVariable String id, Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        if (bookingService.cancelBooking(id, userPrincipal.getId())) {
            return ResponseEntity.ok(new MessageResponse("Booking cancelled successfully"));
        } else {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Unable to cancel booking"));
        }
    }
}
