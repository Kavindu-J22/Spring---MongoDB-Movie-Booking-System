package com.moviebooking.controller;

import com.moviebooking.dto.MessageResponse;
import com.moviebooking.dto.OccupancyReportResponse;
import com.moviebooking.dto.SalesReportResponse;
import com.moviebooking.model.Movie;
import com.moviebooking.model.Showtime;
import com.moviebooking.service.MovieService;
import com.moviebooking.service.ReportService;
import com.moviebooking.service.ShowtimeService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired
    private MovieService movieService;

    @Autowired
    private ShowtimeService showtimeService;

    @Autowired
    private ReportService reportService;

    @Autowired
    private ObjectMapper objectMapper;

    // Movie Management
    @PostMapping("/movies")
    public ResponseEntity<?> createMovie(
            @RequestParam("movie") String movieJson,
            @RequestParam(value = "image", required = false) MultipartFile imageFile) {
        try {
            Movie movie = objectMapper.readValue(movieJson, Movie.class);
            Movie savedMovie = movieService.createMovie(movie, imageFile);
            return ResponseEntity.ok(savedMovie);
        } catch (IOException e) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error creating movie: " + e.getMessage()));
        }
    }

    @PutMapping("/movies/{id}")
    public ResponseEntity<?> updateMovie(
            @PathVariable String id,
            @RequestParam("movie") String movieJson,
            @RequestParam(value = "image", required = false) MultipartFile imageFile) {
        try {
            Movie movieDetails = objectMapper.readValue(movieJson, Movie.class);
            Movie updatedMovie = movieService.updateMovie(id, movieDetails, imageFile);
            if (updatedMovie != null) {
                return ResponseEntity.ok(updatedMovie);
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (IOException e) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error updating movie: " + e.getMessage()));
        }
    }

    @DeleteMapping("/movies/{id}")
    public ResponseEntity<?> deleteMovie(@PathVariable String id) {
        if (movieService.deleteMovie(id)) {
            return ResponseEntity.ok(new MessageResponse("Movie deleted successfully"));
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Showtime Management
    @GetMapping("/showtimes")
    public ResponseEntity<List<Showtime>> getAllShowtimes() {
        List<Showtime> showtimes = showtimeService.getAllShowtimes();
        return ResponseEntity.ok(showtimes);
    }

    @PostMapping("/showtimes")
    public ResponseEntity<Showtime> createShowtime(@RequestBody Showtime showtime) {
        Showtime savedShowtime = showtimeService.createShowtime(showtime);
        return ResponseEntity.ok(savedShowtime);
    }

    @PutMapping("/showtimes/{id}")
    public ResponseEntity<Showtime> updateShowtime(@PathVariable String id, @RequestBody Showtime showtimeDetails) {
        Showtime updatedShowtime = showtimeService.updateShowtime(id, showtimeDetails);
        if (updatedShowtime != null) {
            return ResponseEntity.ok(updatedShowtime);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/showtimes/{id}")
    public ResponseEntity<?> deleteShowtime(@PathVariable String id) {
        if (showtimeService.deleteShowtime(id)) {
            return ResponseEntity.ok(new MessageResponse("Showtime deleted successfully"));
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Reports
    @GetMapping("/reports/sales")
    public ResponseEntity<SalesReportResponse> getSalesReport(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        SalesReportResponse report = reportService.generateSalesReport(startDate, endDate);
        return ResponseEntity.ok(report);
    }

    @GetMapping("/reports/occupancy")
    public ResponseEntity<OccupancyReportResponse> getOccupancyReport() {
        OccupancyReportResponse report = reportService.generateOccupancyReport();
        return ResponseEntity.ok(report);
    }
}
