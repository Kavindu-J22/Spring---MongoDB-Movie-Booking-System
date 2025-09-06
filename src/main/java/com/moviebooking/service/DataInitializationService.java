package com.moviebooking.service;

import com.moviebooking.model.*;
import com.moviebooking.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

@Service
public class DataInitializationService implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MovieRepository movieRepository;

    @Autowired
    private ShowtimeRepository showtimeRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        initializeData();
    }

    private void initializeData() {
        // Create admin user if not exists
        if (!userRepository.existsByEmail("admin@moviebooking.com")) {
            User admin = new User();
            admin.setFirstName("Admin");
            admin.setLastName("User");
            admin.setEmail("admin@moviebooking.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            Set<Role> adminRoles = new HashSet<>();
            adminRoles.add(Role.ROLE_ADMIN);
            admin.setRoles(adminRoles);
            userRepository.save(admin);
        }

        // Create sample customer if not exists
        if (!userRepository.existsByEmail("customer@moviebooking.com")) {
            User customer = new User();
            customer.setFirstName("John");
            customer.setLastName("Doe");
            customer.setEmail("customer@moviebooking.com");
            customer.setPassword(passwordEncoder.encode("customer123"));
            Set<Role> customerRoles = new HashSet<>();
            customerRoles.add(Role.ROLE_CUSTOMER);
            customer.setRoles(customerRoles);
            userRepository.save(customer);
        }

        // Create sample movies if not exists
        if (movieRepository.count() == 0) {
            Movie movie1 = new Movie();
            movie1.setTitle("The Avengers");
            movie1.setDescription("Earth's mightiest heroes must come together and learn to fight as a team.");
            movie1.setGenre("Action, Adventure, Sci-Fi");
            movie1.setDuration(143);
            movie1.setDirector("Joss Whedon");
            movie1.setCast(Arrays.asList("Robert Downey Jr.", "Chris Evans", "Mark Ruffalo", "Chris Hemsworth"));
            movie1.setLanguage("English");
            movie1.setRating("PG-13");
            movie1.setImdbRating(8.0);
            movieRepository.save(movie1);

            Movie movie2 = new Movie();
            movie2.setTitle("Inception");
            movie2.setDescription("A thief who steals corporate secrets through dream-sharing technology.");
            movie2.setGenre("Action, Sci-Fi, Thriller");
            movie2.setDuration(148);
            movie2.setDirector("Christopher Nolan");
            movie2.setCast(Arrays.asList("Leonardo DiCaprio", "Marion Cotillard", "Tom Hardy"));
            movie2.setLanguage("English");
            movie2.setRating("PG-13");
            movie2.setImdbRating(8.8);
            movieRepository.save(movie2);

            Movie movie3 = new Movie();
            movie3.setTitle("The Dark Knight");
            movie3.setDescription("Batman faces the Joker, a criminal mastermind who wants to plunge Gotham City into anarchy.");
            movie3.setGenre("Action, Crime, Drama");
            movie3.setDuration(152);
            movie3.setDirector("Christopher Nolan");
            movie3.setCast(Arrays.asList("Christian Bale", "Heath Ledger", "Aaron Eckhart"));
            movie3.setLanguage("English");
            movie3.setRating("PG-13");
            movie3.setImdbRating(9.0);
            movieRepository.save(movie3);

            // Create sample showtimes
            createSampleShowtimes();
        }
    }

    private void createSampleShowtimes() {
        movieRepository.findAll().forEach(movie -> {
            // Create multiple showtimes for each movie
            LocalDateTime now = LocalDateTime.now();
            
            // Today's showtimes
            createShowtime(movie.getId(), now.plusHours(2), now.plusHours(2).plusMinutes(movie.getDuration()), 1, 100, 12.50);
            createShowtime(movie.getId(), now.plusHours(5), now.plusHours(5).plusMinutes(movie.getDuration()), 2, 80, 12.50);
            createShowtime(movie.getId(), now.plusHours(8), now.plusHours(8).plusMinutes(movie.getDuration()), 1, 100, 15.00);
            
            // Tomorrow's showtimes
            createShowtime(movie.getId(), now.plusDays(1).plusHours(2), now.plusDays(1).plusHours(2).plusMinutes(movie.getDuration()), 1, 100, 12.50);
            createShowtime(movie.getId(), now.plusDays(1).plusHours(5), now.plusDays(1).plusHours(5).plusMinutes(movie.getDuration()), 2, 80, 12.50);
            createShowtime(movie.getId(), now.plusDays(1).plusHours(8), now.plusDays(1).plusHours(8).plusMinutes(movie.getDuration()), 3, 120, 15.00);
        });
    }

    private void createShowtime(String movieId, LocalDateTime startTime, LocalDateTime endTime, 
                               Integer screenNumber, Integer totalSeats, Double ticketPrice) {
        Showtime showtime = new Showtime();
        showtime.setMovieId(movieId);
        showtime.setStartTime(startTime);
        showtime.setEndTime(endTime);
        showtime.setScreenNumber(screenNumber);
        showtime.setTotalSeats(totalSeats);
        showtime.setTicketPrice(ticketPrice);
        showtimeRepository.save(showtime);
    }
}
