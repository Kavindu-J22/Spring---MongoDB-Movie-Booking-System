import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  CircularProgress,
} from '@mui/material';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await axios.get('/movies');
      setMovies(response.data.slice(0, 6)); // Show only first 6 movies on home page
    } catch (error) {
      console.error('Failed to fetch movies:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
          borderRadius: 2,
          color: 'white',
          p: 4,
          mb: 4,
          textAlign: 'center',
        }}
      >
        <Typography variant="h2" component="h1" gutterBottom>
          Welcome to Movie Booking System
        </Typography>
        <Typography variant="h5" component="p" gutterBottom>
          Book your favorite movies with ease
        </Typography>
        <Button
          variant="contained"
          size="large"
          component={Link}
          to="/movies"
          sx={{ mt: 2, bgcolor: 'white', color: 'primary.main' }}
        >
          Browse Movies
        </Button>
      </Box>

      {/* Featured Movies */}
      <Typography variant="h4" component="h2" gutterBottom>
        Featured Movies
      </Typography>
      
      <Grid container spacing={3}>
        {movies.map((movie) => (
          <Grid item xs={12} sm={6} md={4} key={movie.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia
                component="img"
                height="300"
                image={movie.imageUrl || '/placeholder-movie.jpg'}
                alt={movie.title}
                sx={{ objectFit: 'cover' }}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h6" component="h3">
                  {movie.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" noWrap>
                  {movie.description}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  Genre: {movie.genre}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Duration: {movie.duration} minutes
                </Typography>
                {movie.imdbRating && (
                  <Typography variant="body2" color="text.secondary">
                    IMDB: {movie.imdbRating}/10
                  </Typography>
                )}
              </CardContent>
              <Box sx={{ p: 2 }}>
                <Button
                  variant="contained"
                  fullWidth
                  component={Link}
                  to={`/movies/${movie.id}`}
                >
                  View Details
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {movies.length > 0 && (
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Button variant="outlined" size="large" component={Link} to="/movies">
            View All Movies
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default Home;
