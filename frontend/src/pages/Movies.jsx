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
  TextField,
  CircularProgress,
  InputAdornment,
} from '@mui/material';
import { Search } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchMovies();
  }, []);

  useEffect(() => {
    filterMovies();
  }, [searchTerm, movies]);

  const fetchMovies = async () => {
    try {
      const response = await axios.get('/movies');
      setMovies(response.data);
      setFilteredMovies(response.data);
    } catch (error) {
      console.error('Failed to fetch movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterMovies = () => {
    if (!searchTerm) {
      setFilteredMovies(movies);
    } else {
      const filtered = movies.filter(movie =>
        movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        movie.genre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        movie.director?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredMovies(filtered);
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
      <Typography variant="h3" component="h1" gutterBottom>
        All Movies
      </Typography>

      {/* Search Bar */}
      <Box sx={{ mb: 4 }}>
        <TextField
          fullWidth
          placeholder="Search movies by title, genre, or director..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* Movies Grid */}
      <Grid container spacing={3}>
        {filteredMovies.map((movie) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={movie.id}>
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
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {movie.description.length > 100 
                    ? `${movie.description.substring(0, 100)}...` 
                    : movie.description}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Genre:</strong> {movie.genre}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Duration:</strong> {movie.duration} minutes
                </Typography>
                {movie.director && (
                  <Typography variant="body2" color="text.secondary">
                    <strong>Director:</strong> {movie.director}
                  </Typography>
                )}
                {movie.imdbRating && (
                  <Typography variant="body2" color="text.secondary">
                    <strong>IMDB:</strong> {movie.imdbRating}/10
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
                  View Details & Book
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredMovies.length === 0 && !loading && (
        <Box textAlign="center" sx={{ mt: 4 }}>
          <Typography variant="h6" color="text.secondary">
            {searchTerm ? 'No movies found matching your search.' : 'No movies available.'}
          </Typography>
        </Box>
      )}
    </Container>
  );
};

export default Movies;
