import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Paper,
  Card,
  CardContent,
  Button,
  Box,
  Chip,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

const Profile = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [ticketDialog, setTicketDialog] = useState(false);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get('/bookings/my-bookings');
      setBookings(response.data);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewTicket = async (bookingId) => {
    try {
      const response = await axios.get(`/bookings/${bookingId}/ticket`);
      setSelectedTicket(response.data);
      setTicketDialog(true);
    } catch (error) {
      console.error('Failed to fetch ticket:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'CONFIRMED':
        return 'success';
      case 'PENDING_PAYMENT':
        return 'warning';
      case 'CANCELLED':
        return 'error';
      default:
        return 'default';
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

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {location.state?.bookingSuccess && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Booking confirmed successfully! Your ticket has been generated.
        </Alert>
      )}

      <Typography variant="h3" component="h1" gutterBottom>
        My Profile
      </Typography>

      <Grid container spacing={4}>
        {/* User Information */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              User Information
            </Typography>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body1">
                <strong>Name:</strong> {user?.firstName} {user?.lastName}
              </Typography>
              <Typography variant="body1">
                <strong>Email:</strong> {user?.email}
              </Typography>
              <Typography variant="body1">
                <strong>Role:</strong> {user?.roles?.join(', ')}
              </Typography>
            </Box>
          </Paper>
        </Grid>

        {/* Booking History */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Booking History
            </Typography>
            
            {bookings.length === 0 ? (
              <Typography variant="body1" color="text.secondary">
                No bookings found.
              </Typography>
            ) : (
              <Grid container spacing={2}>
                {bookings.map((booking) => (
                  <Grid item xs={12} key={booking.id}>
                    <Card variant="outlined">
                      <CardContent>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                          <Box>
                            <Typography variant="h6" gutterBottom>
                              Booking #{booking.id.slice(-8)}
                            </Typography>
                            <Chip 
                              label={booking.status.replace('_', ' ')} 
                              color={getStatusColor(booking.status)}
                              size="small"
                            />
                          </Box>
                          <Typography variant="h6" color="primary">
                            ${booking.totalPrice}
                          </Typography>
                        </Box>

                        <Grid container spacing={2}>
                          <Grid item xs={12} sm={6}>
                            <Typography variant="body2" color="text.secondary">
                              Seats: {booking.bookedSeatNumbers.join(', ')}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              Quantity: {booking.bookedSeatNumbers.length} tickets
                            </Typography>
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <Typography variant="body2" color="text.secondary">
                              Booked: {formatDateTime(booking.createdAt)}
                            </Typography>
                            {booking.updatedAt !== booking.createdAt && (
                              <Typography variant="body2" color="text.secondary">
                                Updated: {formatDateTime(booking.updatedAt)}
                              </Typography>
                            )}
                          </Grid>
                        </Grid>

                        {booking.status === 'CONFIRMED' && (
                          <Box sx={{ mt: 2 }}>
                            <Button
                              variant="outlined"
                              size="small"
                              onClick={() => handleViewTicket(booking.id)}
                            >
                              View Ticket
                            </Button>
                          </Box>
                        )}
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* Ticket Dialog */}
      <Dialog 
        open={ticketDialog} 
        onClose={() => setTicketDialog(false)} 
        maxWidth="sm" 
        fullWidth
      >
        <DialogTitle>Your Ticket</DialogTitle>
        <DialogContent>
          {selectedTicket && (
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h6" gutterBottom>
                Booking ID: {selectedTicket.bookingId}
              </Typography>
              
              {selectedTicket.qrCodeImageUrl && (
                <Box sx={{ mb: 2 }}>
                  <img 
                    src={selectedTicket.qrCodeImageUrl} 
                    alt="QR Code" 
                    style={{ maxWidth: '200px', height: 'auto' }}
                  />
                </Box>
              )}
              
              <Typography variant="body2" color="text.secondary">
                Show this QR code at the theater entrance
              </Typography>
              
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Generated: {formatDateTime(selectedTicket.generatedAt)}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setTicketDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Profile;
