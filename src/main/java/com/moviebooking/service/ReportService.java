package com.moviebooking.service;

import com.moviebooking.dto.OccupancyReportResponse;
import com.moviebooking.dto.SalesReportResponse;
import com.moviebooking.model.*;
import com.moviebooking.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.aggregation.*;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ReportService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private ShowtimeRepository showtimeRepository;

    @Autowired
    private MovieRepository movieRepository;

    @Autowired
    private MongoTemplate mongoTemplate;

    public SalesReportResponse generateSalesReport(LocalDate startDate, LocalDate endDate) {
        LocalDateTime startDateTime = startDate.atStartOfDay();
        LocalDateTime endDateTime = endDate.atTime(23, 59, 59);

        // Get successful payments within date range
        List<Payment> payments = paymentRepository.findByStatusAndTimestampBetween(
                PaymentStatus.SUCCESS, startDateTime, endDateTime);

        double totalRevenue = payments.stream()
                .mapToDouble(Payment::getAmount)
                .sum();

        int totalBookings = payments.size();

        // Group payments by date
        Map<LocalDate, List<Payment>> paymentsByDate = payments.stream()
                .collect(Collectors.groupingBy(payment -> payment.getTimestamp().toLocalDate()));

        List<SalesReportResponse.DailySales> dailySales = new ArrayList<>();
        LocalDate currentDate = startDate;
        while (!currentDate.isAfter(endDate)) {
            List<Payment> dayPayments = paymentsByDate.getOrDefault(currentDate, new ArrayList<>());
            double dayRevenue = dayPayments.stream().mapToDouble(Payment::getAmount).sum();
            int dayBookings = dayPayments.size();
            
            dailySales.add(new SalesReportResponse.DailySales(currentDate, dayRevenue, dayBookings));
            currentDate = currentDate.plusDays(1);
        }

        return new SalesReportResponse(startDate, endDate, totalRevenue, totalBookings, dailySales);
    }

    public OccupancyReportResponse generateOccupancyReport() {
        List<Showtime> showtimes = showtimeRepository.findAll();
        List<Movie> movies = movieRepository.findAll();
        Map<String, String> movieTitles = movies.stream()
                .collect(Collectors.toMap(Movie::getId, Movie::getTitle));

        List<OccupancyReportResponse.ShowtimeOccupancy> occupancies = new ArrayList<>();
        double totalOccupancyRate = 0.0;

        for (Showtime showtime : showtimes) {
            // Get confirmed bookings for this showtime
            List<Booking> confirmedBookings = bookingRepository.findByShowtimeIdAndStatusIn(
                    showtime.getId(), Arrays.asList(BookingStatus.CONFIRMED));

            int bookedSeats = confirmedBookings.stream()
                    .mapToInt(booking -> booking.getBookedSeatNumbers().size())
                    .sum();

            double occupancyRate = showtime.getTotalSeats() > 0 ? 
                    (double) bookedSeats / showtime.getTotalSeats() * 100 : 0.0;

            String movieTitle = movieTitles.getOrDefault(showtime.getMovieId(), "Unknown Movie");
            String startTimeStr = showtime.getStartTime().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm"));

            occupancies.add(new OccupancyReportResponse.ShowtimeOccupancy(
                    showtime.getId(),
                    movieTitle,
                    startTimeStr,
                    showtime.getTotalSeats(),
                    bookedSeats,
                    occupancyRate
            ));

            totalOccupancyRate += occupancyRate;
        }

        double averageOccupancyRate = showtimes.isEmpty() ? 0.0 : totalOccupancyRate / showtimes.size();

        return new OccupancyReportResponse(occupancies, averageOccupancyRate);
    }
}
