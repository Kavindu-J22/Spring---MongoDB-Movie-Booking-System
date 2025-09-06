package com.moviebooking.service;

import com.moviebooking.model.Movie;
import com.moviebooking.repository.MovieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

@Service
public class MovieService {

    @Autowired
    private MovieRepository movieRepository;

    @Autowired
    private CloudinaryService cloudinaryService;

    public List<Movie> getAllMovies() {
        return movieRepository.findAll();
    }

    public Optional<Movie> getMovieById(String id) {
        return movieRepository.findById(id);
    }

    public List<Movie> searchMoviesByTitle(String title) {
        return movieRepository.findByTitleContainingIgnoreCase(title);
    }

    public List<Movie> searchMoviesByGenre(String genre) {
        return movieRepository.findByGenreContainingIgnoreCase(genre);
    }

    public Movie createMovie(Movie movie, MultipartFile imageFile) throws IOException {
        if (imageFile != null && !imageFile.isEmpty()) {
            String imageUrl = cloudinaryService.uploadImage(imageFile);
            movie.setImageUrl(imageUrl);
        }
        return movieRepository.save(movie);
    }

    public Movie updateMovie(String id, Movie movieDetails, MultipartFile imageFile) throws IOException {
        Optional<Movie> optionalMovie = movieRepository.findById(id);
        if (optionalMovie.isPresent()) {
            Movie movie = optionalMovie.get();
            
            // Update basic fields
            movie.setTitle(movieDetails.getTitle());
            movie.setDescription(movieDetails.getDescription());
            movie.setGenre(movieDetails.getGenre());
            movie.setDuration(movieDetails.getDuration());
            movie.setDirector(movieDetails.getDirector());
            movie.setCast(movieDetails.getCast());
            movie.setLanguage(movieDetails.getLanguage());
            movie.setRating(movieDetails.getRating());
            movie.setImdbRating(movieDetails.getImdbRating());

            // Handle image update
            if (imageFile != null && !imageFile.isEmpty()) {
                // Delete old image if exists
                if (movie.getImageUrl() != null) {
                    String publicId = cloudinaryService.extractPublicIdFromUrl(movie.getImageUrl());
                    if (publicId != null) {
                        try {
                            cloudinaryService.deleteImage(publicId);
                        } catch (IOException e) {
                            // Log error but continue with update
                            System.err.println("Failed to delete old image: " + e.getMessage());
                        }
                    }
                }
                
                // Upload new image
                String newImageUrl = cloudinaryService.uploadImage(imageFile);
                movie.setImageUrl(newImageUrl);
            }

            return movieRepository.save(movie);
        }
        return null;
    }

    public boolean deleteMovie(String id) {
        Optional<Movie> optionalMovie = movieRepository.findById(id);
        if (optionalMovie.isPresent()) {
            Movie movie = optionalMovie.get();
            
            // Delete image from Cloudinary
            if (movie.getImageUrl() != null) {
                String publicId = cloudinaryService.extractPublicIdFromUrl(movie.getImageUrl());
                if (publicId != null) {
                    try {
                        cloudinaryService.deleteImage(publicId);
                    } catch (IOException e) {
                        // Log error but continue with deletion
                        System.err.println("Failed to delete image: " + e.getMessage());
                    }
                }
            }
            
            movieRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
