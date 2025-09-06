package com.moviebooking.repository;

import com.moviebooking.model.Booking;
import com.moviebooking.model.BookingStatus;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingRepository extends MongoRepository<Booking, String> {
    List<Booking> findByUserId(String userId);
    List<Booking> findByShowtimeId(String showtimeId);
    List<Booking> findByShowtimeIdAndStatusIn(String showtimeId, List<BookingStatus> statuses);
    List<Booking> findByUserIdAndStatus(String userId, BookingStatus status);
}
