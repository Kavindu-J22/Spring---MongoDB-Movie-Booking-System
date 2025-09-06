package com.moviebooking.dto;

import java.util.List;

public class OccupancyReportResponse {
    private List<ShowtimeOccupancy> showtimeOccupancies;
    private Double averageOccupancyRate;

    public OccupancyReportResponse() {}

    public OccupancyReportResponse(List<ShowtimeOccupancy> showtimeOccupancies, Double averageOccupancyRate) {
        this.showtimeOccupancies = showtimeOccupancies;
        this.averageOccupancyRate = averageOccupancyRate;
    }

    public List<ShowtimeOccupancy> getShowtimeOccupancies() {
        return showtimeOccupancies;
    }

    public void setShowtimeOccupancies(List<ShowtimeOccupancy> showtimeOccupancies) {
        this.showtimeOccupancies = showtimeOccupancies;
    }

    public Double getAverageOccupancyRate() {
        return averageOccupancyRate;
    }

    public void setAverageOccupancyRate(Double averageOccupancyRate) {
        this.averageOccupancyRate = averageOccupancyRate;
    }

    public static class ShowtimeOccupancy {
        private String showtimeId;
        private String movieTitle;
        private String startTime;
        private Integer totalSeats;
        private Integer bookedSeats;
        private Double occupancyRate;

        public ShowtimeOccupancy() {}

        public ShowtimeOccupancy(String showtimeId, String movieTitle, String startTime, 
                               Integer totalSeats, Integer bookedSeats, Double occupancyRate) {
            this.showtimeId = showtimeId;
            this.movieTitle = movieTitle;
            this.startTime = startTime;
            this.totalSeats = totalSeats;
            this.bookedSeats = bookedSeats;
            this.occupancyRate = occupancyRate;
        }

        public String getShowtimeId() {
            return showtimeId;
        }

        public void setShowtimeId(String showtimeId) {
            this.showtimeId = showtimeId;
        }

        public String getMovieTitle() {
            return movieTitle;
        }

        public void setMovieTitle(String movieTitle) {
            this.movieTitle = movieTitle;
        }

        public String getStartTime() {
            return startTime;
        }

        public void setStartTime(String startTime) {
            this.startTime = startTime;
        }

        public Integer getTotalSeats() {
            return totalSeats;
        }

        public void setTotalSeats(Integer totalSeats) {
            this.totalSeats = totalSeats;
        }

        public Integer getBookedSeats() {
            return bookedSeats;
        }

        public void setBookedSeats(Integer bookedSeats) {
            this.bookedSeats = bookedSeats;
        }

        public Double getOccupancyRate() {
            return occupancyRate;
        }

        public void setOccupancyRate(Double occupancyRate) {
            this.occupancyRate = occupancyRate;
        }
    }
}
