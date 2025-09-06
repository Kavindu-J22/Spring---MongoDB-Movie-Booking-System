package com.moviebooking.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Positive;
import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "bookings")
public class Booking {
    @Id
    private String id;

    @NotBlank
    private String showtimeId;

    @NotBlank
    private String userId;

    @NotEmpty
    private List<String> bookedSeatNumbers;

    @NotNull
    @Positive
    private Double totalPrice;

    @NotNull
    private BookingStatus status;

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;

    public Booking() {}

    public Booking(String showtimeId, String userId, List<String> bookedSeatNumbers, Double totalPrice) {
        this.showtimeId = showtimeId;
        this.userId = userId;
        this.bookedSeatNumbers = bookedSeatNumbers;
        this.totalPrice = totalPrice;
        this.status = BookingStatus.PENDING_PAYMENT;
    }

    // Getters and Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getShowtimeId() {
        return showtimeId;
    }

    public void setShowtimeId(String showtimeId) {
        this.showtimeId = showtimeId;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public List<String> getBookedSeatNumbers() {
        return bookedSeatNumbers;
    }

    public void setBookedSeatNumbers(List<String> bookedSeatNumbers) {
        this.bookedSeatNumbers = bookedSeatNumbers;
    }

    public Double getTotalPrice() {
        return totalPrice;
    }

    public void setTotalPrice(Double totalPrice) {
        this.totalPrice = totalPrice;
    }

    public BookingStatus getStatus() {
        return status;
    }

    public void setStatus(BookingStatus status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
