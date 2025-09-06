import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Paper,
  Box,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Card,
  CardContent,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import axios from 'axios';

const AdminReports = () => {
  const [salesReport, setSalesReport] = useState(null);
  const [occupancyReport, setOccupancyReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [startDate, setStartDate] = useState(dayjs().subtract(30, 'day'));
  const [endDate, setEndDate] = useState(dayjs());

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const [salesResponse, occupancyResponse] = await Promise.all([
        axios.get('/admin/reports/sales', {
          params: {
            startDate: startDate.format('YYYY-MM-DD'),
            endDate: endDate.format('YYYY-MM-DD'),
          }
        }),
        axios.get('/admin/reports/occupancy')
      ]);
      
      setSalesReport(salesResponse.data);
      setOccupancyReport(occupancyResponse.data);
    } catch (error) {
      console.error('Failed to fetch reports:', error);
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
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Reports & Analytics
        </Typography>

        {/* Date Range Selector */}
        <Paper sx={{ p: 3, mb: 4 }}>
          <Typography variant="h6" gutterBottom>
            Sales Report Date Range
          </Typography>
          <Grid container spacing={2} alignItems="center">
            <Grid item>
              <DatePicker
                label="Start Date"
                value={startDate}
                onChange={setStartDate}
                renderInput={(params) => <TextField {...params} />}
              />
            </Grid>
            <Grid item>
              <DatePicker
                label="End Date"
                value={endDate}
                onChange={setEndDate}
                renderInput={(params) => <TextField {...params} />}
              />
            </Grid>
            <Grid item>
              <Button variant="contained" onClick={fetchReports}>
                Generate Report
              </Button>
            </Grid>
          </Grid>
        </Paper>

        <Grid container spacing={4}>
          {/* Sales Report */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h5" gutterBottom>
                Sales Report
              </Typography>
              
              {salesReport && (
                <>
                  <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid item xs={6}>
                      <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                          <Typography variant="h4" color="primary">
                            ${salesReport.totalRevenue?.toFixed(2) || '0.00'}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Total Revenue
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                    <Grid item xs={6}>
                      <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                          <Typography variant="h4" color="success.main">
                            {salesReport.totalBookings || 0}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Total Bookings
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  </Grid>

                  <Typography variant="h6" gutterBottom>
                    Daily Sales
                  </Typography>
                  <TableContainer>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Date</TableCell>
                          <TableCell align="right">Revenue</TableCell>
                          <TableCell align="right">Bookings</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {salesReport.dailySales?.map((day) => (
                          <TableRow key={day.date}>
                            <TableCell>{day.date}</TableCell>
                            <TableCell align="right">${day.revenue?.toFixed(2) || '0.00'}</TableCell>
                            <TableCell align="right">{day.bookings || 0}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </>
              )}
            </Paper>
          </Grid>

          {/* Occupancy Report */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h5" gutterBottom>
                Occupancy Report
              </Typography>
              
              {occupancyReport && (
                <>
                  <Card sx={{ mb: 3 }}>
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Typography variant="h4" color="warning.main">
                        {occupancyReport.averageOccupancyRate?.toFixed(1) || '0.0'}%
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Average Occupancy Rate
                      </Typography>
                    </CardContent>
                  </Card>

                  <Typography variant="h6" gutterBottom>
                    Showtime Occupancy
                  </Typography>
                  <TableContainer sx={{ maxHeight: 400 }}>
                    <Table size="small" stickyHeader>
                      <TableHead>
                        <TableRow>
                          <TableCell>Movie</TableCell>
                          <TableCell>Screen</TableCell>
                          <TableCell align="right">Booked</TableCell>
                          <TableCell align="right">Total</TableCell>
                          <TableCell align="right">Rate</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {occupancyReport.showtimeOccupancies?.map((showtime) => (
                          <TableRow key={showtime.showtimeId}>
                            <TableCell>{showtime.movieTitle}</TableCell>
                            <TableCell>{showtime.screenNumber || 'N/A'}</TableCell>
                            <TableCell align="right">{showtime.bookedSeats || 0}</TableCell>
                            <TableCell align="right">{showtime.totalSeats || 0}</TableCell>
                            <TableCell align="right">
                              {showtime.occupancyRate?.toFixed(1) || '0.0'}%
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </LocalizationProvider>
  );
};

export default AdminReports;
