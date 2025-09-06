package com.moviebooking.service;

import com.moviebooking.dto.PaymentRequest;
import com.moviebooking.dto.PaymentResponse;
import com.moviebooking.model.Booking;
import com.moviebooking.model.BookingStatus;
import com.moviebooking.model.Payment;
import com.moviebooking.model.PaymentStatus;
import com.moviebooking.repository.BookingRepository;
import com.moviebooking.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.UUID;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private BookingRepository bookingRepository;

    public PaymentResponse processPayment(String bookingId, PaymentRequest paymentRequest) {
        // Get booking details
        Optional<Booking> bookingOpt = bookingRepository.findById(bookingId);
        if (bookingOpt.isEmpty()) {
            return new PaymentResponse(null, bookingId, PaymentStatus.FAILED, 
                    null, "Booking not found", 0.0);
        }

        Booking booking = bookingOpt.get();
        
        // Check if booking is in correct status
        if (booking.getStatus() != BookingStatus.PENDING_PAYMENT) {
            return new PaymentResponse(null, bookingId, PaymentStatus.FAILED, 
                    null, "Booking is not pending payment", booking.getTotalPrice());
        }

        // Simulate payment processing based on card number
        PaymentStatus paymentStatus = simulatePaymentProcessing(paymentRequest.getCardNumber());
        String transactionId = UUID.randomUUID().toString();

        // Create payment record
        Payment payment = new Payment(bookingId, booking.getTotalPrice(), paymentStatus, transactionId);
        payment.setCardNumber(getLastFourDigits(paymentRequest.getCardNumber()));
        payment = paymentRepository.save(payment);

        // Update booking status based on payment result
        if (paymentStatus == PaymentStatus.SUCCESS) {
            booking.setStatus(BookingStatus.CONFIRMED);
            bookingRepository.save(booking);
        }

        String message = paymentStatus == PaymentStatus.SUCCESS ? 
                "Payment processed successfully" : "Payment failed";

        return new PaymentResponse(payment.getId(), bookingId, paymentStatus, 
                transactionId, message, booking.getTotalPrice());
    }

    public Optional<Payment> getPaymentByBookingId(String bookingId) {
        return paymentRepository.findByBookingId(bookingId);
    }

    private PaymentStatus simulatePaymentProcessing(String cardNumber) {
        // Simple simulation logic:
        // Cards starting with '4' are successful (Visa simulation)
        // Cards starting with '5' are successful (Mastercard simulation)
        // All other cards fail
        if (cardNumber.startsWith("4") || cardNumber.startsWith("5")) {
            return PaymentStatus.SUCCESS;
        } else {
            return PaymentStatus.FAILED;
        }
    }

    private String getLastFourDigits(String cardNumber) {
        if (cardNumber != null && cardNumber.length() >= 4) {
            return "**** **** **** " + cardNumber.substring(cardNumber.length() - 4);
        }
        return "****";
    }
}
