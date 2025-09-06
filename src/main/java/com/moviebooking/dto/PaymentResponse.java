package com.moviebooking.dto;

import com.moviebooking.model.PaymentStatus;

public class PaymentResponse {
    private String paymentId;
    private String bookingId;
    private PaymentStatus status;
    private String transactionId;
    private String message;
    private Double amount;

    public PaymentResponse() {}

    public PaymentResponse(String paymentId, String bookingId, PaymentStatus status, 
                          String transactionId, String message, Double amount) {
        this.paymentId = paymentId;
        this.bookingId = bookingId;
        this.status = status;
        this.transactionId = transactionId;
        this.message = message;
        this.amount = amount;
    }

    public String getPaymentId() {
        return paymentId;
    }

    public void setPaymentId(String paymentId) {
        this.paymentId = paymentId;
    }

    public String getBookingId() {
        return bookingId;
    }

    public void setBookingId(String bookingId) {
        this.bookingId = bookingId;
    }

    public PaymentStatus getStatus() {
        return status;
    }

    public void setStatus(PaymentStatus status) {
        this.status = status;
    }

    public String getTransactionId() {
        return transactionId;
    }

    public void setTransactionId(String transactionId) {
        this.transactionId = transactionId;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }
}
