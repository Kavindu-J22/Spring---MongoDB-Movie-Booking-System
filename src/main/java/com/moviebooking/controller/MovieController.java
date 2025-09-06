package com.moviebooking.controller;

import com.moviebooking.model.Movie;
import com.moviebooking.model.Showtime;
import com.moviebooking.service.MovieService;
import com.moviebooking.service.ShowtimeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/movies")
public class MovieController {

    @Autowired
    private MovieService movieService;

    @Autowired
    private ShowtimeService showtimeService;

    @GetMapping
    public ResponseEntity<List<Movie>> getAllMovies() {
        List<Movie> movies = movieService.getAllMovies();
        return ResponseEntity.ok(movies);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Movie> getMovieById(@PathVariable String id) {
        Optional<Movie> movie = movieService.getMovieById(id);
        return movie.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    public ResponseEntity<List<Movie>> searchMovies(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String genre) {
        
        List<Movie> movies;
        if (title != null && !title.isEmpty()) {
            movies = movieService.searchMoviesByTitle(title);
        } else if (genre != null && !genre.isEmpty()) {
            movies = movieService.searchMoviesByGenre(genre);
        } else {
            movies = movieService.getAllMovies();
        }
        
        return ResponseEntity.ok(movies);
    }

    @GetMapping("/{id}/showtimes")
    public ResponseEntity<List<Showtime>> getMovieShowtimes(@PathVariable String id) {
        List<Showtime> showtimes = showtimeService.getUpcomingShowtimesByMovieId(id);
        return ResponseEntity.ok(showtimes);
    }
}
