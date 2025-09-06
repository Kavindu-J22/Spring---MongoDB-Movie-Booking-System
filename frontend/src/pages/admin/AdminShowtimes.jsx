import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Alert,
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import axios from 'axios';

const AdminShowtimes = () => {
  const [showtimes, setShowtimes] = useState([]);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingShowtime, setEditingShowtime] = useState(null);
  const [formData, setFormData] = useState({
    movieId: '',
    startTime: '',
    screenNumber: '',
    totalSeats: '',
    ticketPrice: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [showtimesResponse, moviesResponse] = await Promise.all([
        axios.get('/admin/showtimes'),
        axios.get('/movies')
      ]);
      setShowtimes(showtimesResponse.data);
      setMovies(moviesResponse.data);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddShowtime = () => {
    setEditingShowtime(null);
    setFormData({
      movieId: '',
      startTime: '',
      screenNumber: '',
      totalSeats: '100',
      ticketPrice: '12.50',
    });
    setDialogOpen(true);
  };

  const handleEditShowtime = (showtime) => {
    setEditingShowtime(showtime);
    setFormData({
      movieId: showtime.movieId,
      startTime: new Date(showtime.startTime).toISOString().slice(0, 16),
      screenNumber: showtime.screenNumber.toString(),
      totalSeats: showtime.totalSeats.toString(),
      ticketPrice: showtime.ticketPrice.toString(),
    });
    setDialogOpen(true);
  };

  const handleSubmit = async () => {
    setError('');
    setSuccess('');

    try {
      const showtimeData = {
        movieId: formData.movieId,
        startTime: new Date(formData.startTime).toISOString(),
        endTime: new Date(new Date(formData.startTime).getTime() + 2 * 60 * 60 * 1000).toISOString(), // +2 hours
        screenNumber: parseInt(formData.screenNumber),
        totalSeats: parseInt(formData.totalSeats),
        ticketPrice: parseFloat(formData.ticketPrice),
      };

      if (editingShowtime) {
        await axios.put(`/admin/showtimes/${editingShowtime.id}`, showtimeData);
        setSuccess('Showtime updated successfully');
      } else {
        await axios.post('/admin/showtimes', showtimeData);
        setSuccess('Showtime created successfully');
      }

      setDialogOpen(false);
      fetchData();
    } catch (error) {
      setError(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleDeleteShowtime = async (showtimeId) => {
    if (window.confirm('Are you sure you want to delete this showtime?')) {
      try {
        await axios.delete(`/admin/showtimes/${showtimeId}`);
        setSuccess('Showtime deleted successfully');
        fetchData();
      } catch (error) {
        setError(error.response?.data?.message || 'Delete failed');
      }
    }
  };

  const getMovieTitle = (movieId) => {
    const movie = movies.find(m => m.id === movieId);
    return movie ? movie.title : 'Unknown Movie';
  };

  const formatDateTime = (dateTime) => {
    return new Date(dateTime).toLocaleString();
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
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h3" component="h1">
          Showtime Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleAddShowtime}
        >
          Add Showtime
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Movie</TableCell>
              <TableCell>Start Time</TableCell>
              <TableCell>Screen</TableCell>
              <TableCell>Total Seats</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {showtimes.map((showtime) => (
              <TableRow key={showtime.id}>
                <TableCell>{getMovieTitle(showtime.movieId)}</TableCell>
                <TableCell>{formatDateTime(showtime.startTime)}</TableCell>
                <TableCell>{showtime.screenNumber}</TableCell>
                <TableCell>{showtime.totalSeats}</TableCell>
                <TableCell>${showtime.ticketPrice}</TableCell>
                <TableCell>
                  <Button
                    size="small"
                    startIcon={<Edit />}
                    onClick={() => handleEditShowtime(showtime)}
                    sx={{ mr: 1 }}
                  >
                    Edit
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    startIcon={<Delete />}
                    onClick={() => handleDeleteShowtime(showtime.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Showtime Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingShowtime ? 'Edit Showtime' : 'Add New Showtime'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <TextField
              fullWidth
              select
              label="Movie"
              value={formData.movieId}
              onChange={(e) => setFormData({...formData, movieId: e.target.value})}
              sx={{ mb: 2 }}
              required
            >
              {movies.map((movie) => (
                <MenuItem key={movie.id} value={movie.id}>
                  {movie.title}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              fullWidth
              label="Start Time"
              type="datetime-local"
              value={formData.startTime}
              onChange={(e) => setFormData({...formData, startTime: e.target.value})}
              sx={{ mb: 2 }}
              InputLabelProps={{ shrink: true }}
              required
            />

            <TextField
              fullWidth
              label="Screen Number"
              type="number"
              value={formData.screenNumber}
              onChange={(e) => setFormData({...formData, screenNumber: e.target.value})}
              sx={{ mb: 2 }}
              required
            />

            <TextField
              fullWidth
              label="Total Seats"
              type="number"
              value={formData.totalSeats}
              onChange={(e) => setFormData({...formData, totalSeats: e.target.value})}
              sx={{ mb: 2 }}
              required
            />

            <TextField
              fullWidth
              label="Ticket Price"
              type="number"
              inputProps={{ step: 0.01 }}
              value={formData.ticketPrice}
              onChange={(e) => setFormData({...formData, ticketPrice: e.target.value})}
              required
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            {editingShowtime ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AdminShowtimes;
