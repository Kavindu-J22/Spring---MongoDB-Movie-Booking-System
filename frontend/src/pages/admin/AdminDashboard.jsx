import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Box,
} from '@mui/material';
import {
  Movie,
  Schedule,
  Assessment,
  People,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const dashboardItems = [
    {
      title: 'Movie Management',
      description: 'Add, edit, and manage movies in the system',
      icon: <Movie sx={{ fontSize: 40 }} />,
      link: '/admin/movies',
      color: '#1976d2',
    },
    {
      title: 'Showtime Management',
      description: 'Schedule and manage movie showtimes',
      icon: <Schedule sx={{ fontSize: 40 }} />,
      link: '/admin/showtimes',
      color: '#388e3c',
    },
    {
      title: 'Reports & Analytics',
      description: 'View sales reports and occupancy statistics',
      icon: <Assessment sx={{ fontSize: 40 }} />,
      link: '/admin/reports',
      color: '#f57c00',
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Admin Dashboard
      </Typography>
      
      <Typography variant="body1" color="text.secondary" paragraph>
        Welcome to the Movie Booking System admin panel. Manage movies, showtimes, and view analytics.
      </Typography>

      <Grid container spacing={4} sx={{ mt: 2 }}>
        {dashboardItems.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 3,
                }
              }}
            >
              <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                <Box sx={{ color: item.color, mb: 2 }}>
                  {item.icon}
                </Box>
                <Typography variant="h5" component="h2" gutterBottom>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.description}
                </Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
                <Button
                  variant="contained"
                  component={Link}
                  to={item.link}
                  sx={{ bgcolor: item.color }}
                >
                  Manage
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Quick Stats */}
      <Box sx={{ mt: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom>
          Quick Overview
        </Typography>
        
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Movie sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                <Typography variant="h4" component="div">
                  -
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Movies
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Schedule sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
                <Typography variant="h4" component="div">
                  -
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Active Showtimes
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <People sx={{ fontSize: 40, color: 'warning.main', mb: 1 }} />
                <Typography variant="h4" component="div">
                  -
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Users
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Assessment sx={{ fontSize: 40, color: 'error.main', mb: 1 }} />
                <Typography variant="h4" component="div">
                  -
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Today's Bookings
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default AdminDashboard;
