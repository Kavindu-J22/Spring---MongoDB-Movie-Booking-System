import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  Box,
  Chip,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Booking = () => {
  const { showtimeId } = useParams();
  const navigate = useNavigate();
  const [showtime, setShowtime] = useState(null);
  const [movie, setMovie] = useState(null);
  const [seatAvailability, setSeatAvailability] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [paymentDialog, setPaymentDialog] = useState(false);
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardHolderName: '',
    expiryDate: '',
    cvv: '',
  });
  const [bookingId, setBookingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchShowtimeDetails();
    fetchSeatAvailability();
  }, [showtimeId]);

  const fetchShowtimeDetails = async () => {
    try {
      const response = await axios.get(`/admin/showtimes`);
      const currentShowtime = response.data.find(s => s.id === showtimeId);
      setShowtime(currentShowtime);
      
      if (currentShowtime) {
        const movieResponse = await axios.get(`/movies/${currentShowtime.movieId}`);
        setMovie(movieResponse.data);
      }
    } catch (error) {
      console.error('Failed to fetch showtime details:', error);
    }
  };

  const fetchSeatAvailability = async () => {
    try {
      const response = await axios.get(`/bookings/showtimes/${showtimeId}/seats`);
      setSeatAvailability(response.data);
    } catch (error) {
      console.error('Failed to fetch seat availability:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSeatClick = (seatNumber) => {
    if (seatAvailability.bookedSeats.includes(seatNumber)) {
      return; // Seat is already booked
    }

    setSelectedSeats(prev => {
      if (prev.includes(seatNumber)) {
        return prev.filter(seat => seat !== seatNumber);
      } else {
        return [...prev, seatNumber];
      }
    });
  };

  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      setError('Please select at least one seat');
      return;
    }

    setBookingLoading(true);
    try {
      const response = await axios.post('/bookings', {
        showtimeId,
        seatNumbers: selectedSeats,
      });
      setBookingId(response.data.id);
      setPaymentDialog(true);
    } catch (error) {
      setError(error.response?.data?.message || 'Booking failed');
    } finally {
      setBookingLoading(false);
    }
  };

  const handlePayment = async () => {
    try {
      const response = await axios.post(`/bookings/${bookingId}/pay`, paymentData);
      if (response.data.status === 'SUCCESS') {
        navigate('/profile', { state: { bookingSuccess: true } });
      } else {
        setError(response.data.message);
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Payment failed');
    }
  };

  const renderSeatGrid = () => {
    if (!seatAvailability) return null;

    const rows = {};
    seatAvailability.availableSeats.concat(seatAvailability.bookedSeats).forEach(seat => {
      const row = seat.charAt(0);
      if (!rows[row]) rows[row] = [];
      rows[row].push(seat);
    });

    return Object.keys(rows).sort().map(row => (
      <Box key={row} sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
        <Typography variant="body2" sx={{ mr: 2, minWidth: 20 }}>{row}</Typography>
        {rows[row].sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1))).map(seat => {
          const isBooked = seatAvailability.bookedSeats.includes(seat);
          const isSelected = selectedSeats.includes(seat);
          
          return (
            <Button
              key={seat}
              variant={isSelected ? 'contained' : 'outlined'}
              size="small"
              sx={{
                minWidth: 40,
                height: 40,
                m: 0.5,
                bgcolor: isBooked ? 'grey.400' : isSelected ? 'primary.main' : 'white',
                color: isBooked ? 'white' : isSelected ? 'white' : 'primary.main',
                '&:hover': {
                  bgcolor: isBooked ? 'grey.400' : isSelected ? 'primary.dark' : 'primary.light',
                },
              }}
              disabled={isBooked}
              onClick={() => handleSeatClick(seat)}
            >
              {seat.slice(1)}
            </Button>
          );
        })}
      </Box>
    ));
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  if (!showtime || !movie) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Typography variant="h4">Showtime not found</Typography>
      </Container>
    );
  }

  const totalPrice = selectedSeats.length * showtime.ticketPrice;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Book Tickets
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              {movie.title}
            </Typography>
            <Typography variant="body1" gutterBottom>
              Screen {showtime.screenNumber} • {new Date(showtime.startTime).toLocaleString()}
            </Typography>
            
            <Box sx={{ mt: 3, mb: 2 }}>
              <Typography variant="h6" gutterBottom>
                Select Seats
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                <Box sx={{ textAlign: 'center' }}>
                  <Box sx={{ 
                    width: 200, 
                    height: 20, 
                    bgcolor: 'grey.300', 
                    borderRadius: 1,
                    mb: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Typography variant="caption">SCREEN</Typography>
                  </Box>
                </Box>
              </Box>
              
              {renderSeatGrid()}
              
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2, gap: 2 }}>
                <Chip label="Available" variant="outlined" />
                <Chip label="Selected" color="primary" />
                <Chip label="Booked" sx={{ bgcolor: 'grey.400', color: 'white' }} />
              </Box>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {error}
              </Alert>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Booking Summary
            </Typography>
            
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2">Movie: {movie.title}</Typography>
              <Typography variant="body2">
                Date: {new Date(showtime.startTime).toLocaleDateString()}
              </Typography>
              <Typography variant="body2">
                Time: {new Date(showtime.startTime).toLocaleTimeString()}
              </Typography>
              <Typography variant="body2">Screen: {showtime.screenNumber}</Typography>
            </Box>

            {selectedSeats.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2">
                  Selected Seats: {selectedSeats.join(', ')}
                </Typography>
                <Typography variant="body2">
                  Quantity: {selectedSeats.length}
                </Typography>
                <Typography variant="body2">
                  Price per ticket: ${showtime.ticketPrice}
                </Typography>
                <Typography variant="h6" sx={{ mt: 1 }}>
                  Total: ${totalPrice.toFixed(2)}
                </Typography>
              </Box>
            )}

            <Button
              variant="contained"
              fullWidth
              size="large"
              onClick={handleBooking}
              disabled={selectedSeats.length === 0 || bookingLoading}
            >
              {bookingLoading ? <CircularProgress size={24} /> : 'Book Now'}
            </Button>
          </Paper>
        </Grid>
      </Grid>

      {/* Payment Dialog */}
      <Dialog open={paymentDialog} onClose={() => setPaymentDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Payment Details</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Total Amount: ${totalPrice.toFixed(2)}
          </Typography>
          
          <TextField
            fullWidth
            label="Card Number"
            value={paymentData.cardNumber}
            onChange={(e) => setPaymentData({...paymentData, cardNumber: e.target.value})}
            sx={{ mb: 2 }}
            placeholder="4111111111111111 (for success)"
          />
          
          <TextField
            fullWidth
            label="Card Holder Name"
            value={paymentData.cardHolderName}
            onChange={(e) => setPaymentData({...paymentData, cardHolderName: e.target.value})}
            sx={{ mb: 2 }}
          />
          
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Expiry Date"
                placeholder="MM/YY"
                value={paymentData.expiryDate}
                onChange={(e) => setPaymentData({...paymentData, expiryDate: e.target.value})}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="CVV"
                value={paymentData.cvv}
                onChange={(e) => setPaymentData({...paymentData, cvv: e.target.value})}
              />
            </Grid>
          </Grid>

          <Alert severity="info" sx={{ mt: 2 }}>
            Test cards: 4111111111111111 (success), 3111111111111111 (failure)
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPaymentDialog(false)}>Cancel</Button>
          <Button onClick={handlePayment} variant="contained">
            Pay Now
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Booking;
