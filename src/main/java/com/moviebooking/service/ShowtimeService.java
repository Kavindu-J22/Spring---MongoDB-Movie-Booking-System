package com.moviebooking.service;

import com.moviebooking.model.Showtime;
import com.moviebooking.repository.ShowtimeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class ShowtimeService {

    @Autowired
    private ShowtimeRepository showtimeRepository;

    public List<Showtime> getAllShowtimes() {
        return showtimeRepository.findAll();
    }

    public Optional<Showtime> getShowtimeById(String id) {
        return showtimeRepository.findById(id);
    }

    public List<Showtime> getShowtimesByMovieId(String movieId) {
        return showtimeRepository.findByMovieId(movieId);
    }

    public List<Showtime> getUpcomingShowtimesByMovieId(String movieId) {
        return showtimeRepository.findByMovieIdAndStartTimeAfter(movieId, LocalDateTime.now());
    }

    public List<Showtime> getShowtimesBetween(LocalDateTime start, LocalDateTime end) {
        return showtimeRepository.findByStartTimeBetween(start, end);
    }

    public Showtime createShowtime(Showtime showtime) {
        return showtimeRepository.save(showtime);
    }

    public Showtime updateShowtime(String id, Showtime showtimeDetails) {
        Optional<Showtime> optionalShowtime = showtimeRepository.findById(id);
        if (optionalShowtime.isPresent()) {
            Showtime showtime = optionalShowtime.get();
            showtime.setMovieId(showtimeDetails.getMovieId());
            showtime.setStartTime(showtimeDetails.getStartTime());
            showtime.setEndTime(showtimeDetails.getEndTime());
            showtime.setScreenNumber(showtimeDetails.getScreenNumber());
            showtime.setTotalSeats(showtimeDetails.getTotalSeats());
            showtime.setTicketPrice(showtimeDetails.getTicketPrice());
            return showtimeRepository.save(showtime);
        }
        return null;
    }

    public boolean deleteShowtime(String id) {
        if (showtimeRepository.existsById(id)) {
            showtimeRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
