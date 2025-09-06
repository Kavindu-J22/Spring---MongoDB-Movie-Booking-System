package com.moviebooking.service;

import com.moviebooking.dto.SeatAvailabilityResponse;
import com.moviebooking.model.Booking;
import com.moviebooking.model.BookingStatus;
import com.moviebooking.model.Showtime;
import com.moviebooking.repository.BookingRepository;
import com.moviebooking.repository.ShowtimeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private ShowtimeRepository showtimeRepository;

    public List<Booking> getUserBookings(String userId) {
        return bookingRepository.findByUserId(userId);
    }

    public Optional<Booking> getBookingById(String id) {
        return bookingRepository.findById(id);
    }

    public SeatAvailabilityResponse getSeatAvailability(String showtimeId) {
        Optional<Showtime> showtimeOpt = showtimeRepository.findById(showtimeId);
        if (showtimeOpt.isEmpty()) {
            return null;
        }

        Showtime showtime = showtimeOpt.get();
        int totalSeats = showtime.getTotalSeats();

        // Get all booked seats for this showtime (confirmed and pending payment)
        List<BookingStatus> occupiedStatuses = Arrays.asList(BookingStatus.CONFIRMED, BookingStatus.PENDING_PAYMENT);
        List<Booking> bookings = bookingRepository.findByShowtimeIdAndStatusIn(showtimeId, occupiedStatuses);

        List<String> bookedSeats = bookings.stream()
                .flatMap(booking -> booking.getBookedSeatNumbers().stream())
                .collect(Collectors.toList());

        // Generate all seat numbers (A1, A2, ..., J10 for example)
        List<String> allSeats = generateSeatNumbers(totalSeats);
        List<String> availableSeats = allSeats.stream()
                .filter(seat -> !bookedSeats.contains(seat))
                .collect(Collectors.toList());

        return new SeatAvailabilityResponse(showtimeId, totalSeats, bookedSeats, availableSeats);
    }

    public Booking createBooking(String userId, String showtimeId, List<String> seatNumbers) {
        // Check if seats are available
        SeatAvailabilityResponse availability = getSeatAvailability(showtimeId);
        if (availability == null) {
            throw new RuntimeException("Showtime not found");
        }

        // Check if any of the requested seats are already booked
        for (String seat : seatNumbers) {
            if (availability.getBookedSeats().contains(seat)) {
                throw new RuntimeException("Seat " + seat + " is already booked");
            }
        }

        // Get showtime to calculate total price
        Optional<Showtime> showtimeOpt = showtimeRepository.findById(showtimeId);
        if (showtimeOpt.isEmpty()) {
            throw new RuntimeException("Showtime not found");
        }

        Showtime showtime = showtimeOpt.get();
        double totalPrice = seatNumbers.size() * showtime.getTicketPrice();

        Booking booking = new Booking(showtimeId, userId, seatNumbers, totalPrice);
        return bookingRepository.save(booking);
    }

    public Booking updateBookingStatus(String bookingId, BookingStatus status) {
        Optional<Booking> bookingOpt = bookingRepository.findById(bookingId);
        if (bookingOpt.isPresent()) {
            Booking booking = bookingOpt.get();
            booking.setStatus(status);
            return bookingRepository.save(booking);
        }
        return null;
    }

    public boolean cancelBooking(String bookingId, String userId) {
        Optional<Booking> bookingOpt = bookingRepository.findById(bookingId);
        if (bookingOpt.isPresent()) {
            Booking booking = bookingOpt.get();
            // Only allow cancellation if booking belongs to user and is not confirmed
            if (booking.getUserId().equals(userId) && booking.getStatus() == BookingStatus.PENDING_PAYMENT) {
                booking.setStatus(BookingStatus.CANCELLED);
                bookingRepository.save(booking);
                return true;
            }
        }
        return false;
    }

    private List<String> generateSeatNumbers(int totalSeats) {
        List<String> seats = new ArrayList<>();
        int seatsPerRow = 10; // Assuming 10 seats per row
        int rows = (int) Math.ceil((double) totalSeats / seatsPerRow);
        
        for (int row = 0; row < rows; row++) {
            char rowLetter = (char) ('A' + row);
            int seatsInThisRow = Math.min(seatsPerRow, totalSeats - (row * seatsPerRow));
            
            for (int seat = 1; seat <= seatsInThisRow; seat++) {
                seats.add(rowLetter + String.valueOf(seat));
            }
        }
        
        return seats;
    }
}
