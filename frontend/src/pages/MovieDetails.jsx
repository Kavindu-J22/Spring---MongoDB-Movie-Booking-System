import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Box,
  Chip,
  CircularProgress,
  Paper,
  Divider,
} from '@mui/material';
import { AccessTime, Star, Person, Language } from '@mui/icons-material';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [showtimes, setShowtimes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovieDetails();
    fetchShowtimes();
  }, [id]);

  const fetchMovieDetails = async () => {
    try {
      const response = await axios.get(`/movies/${id}`);
      setMovie(response.data);
    } catch (error) {
      console.error('Failed to fetch movie details:', error);
    }
  };

  const fetchShowtimes = async () => {
    try {
      const response = await axios.get(`/movies/${id}/showtimes`);
      setShowtimes(response.data);
    } catch (error) {
      console.error('Failed to fetch showtimes:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDateTime = (dateTime) => {
    return new Date(dateTime).toLocaleString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  if (!movie) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Typography variant="h4">Movie not found</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={4}>
        {/* Movie Poster */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardMedia
              component="img"
              image={movie.imageUrl || '/placeholder-movie.jpg'}
              alt={movie.title}
              sx={{ height: 500, objectFit: 'cover' }}
            />
          </Card>
        </Grid>

        {/* Movie Details */}
        <Grid item xs={12} md={8}>
          <Typography variant="h3" component="h1" gutterBottom>
            {movie.title}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 2 }}>
            {movie.imdbRating && (
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Star sx={{ color: 'gold', mr: 0.5 }} />
                <Typography variant="body1">
                  {movie.imdbRating}/10
                </Typography>
              </Box>
            )}
            
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <AccessTime sx={{ mr: 0.5 }} />
              <Typography variant="body1">
                {movie.duration} minutes
              </Typography>
            </Box>

            {movie.rating && (
              <Chip label={movie.rating} variant="outlined" />
            )}
          </Box>

          <Typography variant="h6" gutterBottom>
            Description
          </Typography>
          <Typography variant="body1" paragraph>
            {movie.description}
          </Typography>

          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle1" gutterBottom>
                <strong>Genre:</strong> {movie.genre}
              </Typography>
            </Grid>
            {movie.director && (
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" gutterBottom>
                  <Person sx={{ mr: 0.5, verticalAlign: 'middle' }} />
                  <strong>Director:</strong> {movie.director}
                </Typography>
              </Grid>
            )}
            {movie.language && (
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" gutterBottom>
                  <Language sx={{ mr: 0.5, verticalAlign: 'middle' }} />
                  <strong>Language:</strong> {movie.language}
                </Typography>
              </Grid>
            )}
          </Grid>

          {movie.cast && movie.cast.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Cast
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {movie.cast.map((actor, index) => (
                  <Chip key={index} label={actor} variant="outlined" />
                ))}
              </Box>
            </Box>
          )}
        </Grid>
      </Grid>

      <Divider sx={{ my: 4 }} />

      {/* Showtimes */}
      <Typography variant="h4" component="h2" gutterBottom>
        Showtimes
      </Typography>

      {showtimes.length > 0 ? (
        <Grid container spacing={2}>
          {showtimes.map((showtime) => (
            <Grid item xs={12} sm={6} md={4} key={showtime.id}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Screen {showtime.screenNumber}
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {formatDateTime(showtime.startTime)}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Price: ${showtime.ticketPrice}
                </Typography>
                <Button
                  variant="contained"
                  fullWidth
                  component={Link}
                  to={`/booking/${showtime.id}`}
                  sx={{ mt: 1 }}
                >
                  Book Now
                </Button>
              </Paper>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Typography variant="body1" color="text.secondary">
          No showtimes available for this movie.
        </Typography>
      )}
    </Container>
  );
};

export default MovieDetails;
