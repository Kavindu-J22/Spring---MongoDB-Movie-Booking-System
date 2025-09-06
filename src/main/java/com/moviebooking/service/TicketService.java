package com.moviebooking.service;

import com.moviebooking.model.Ticket;
import com.moviebooking.repository.TicketRepository;
import net.glxn.qrgen.javase.QRCode;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Base64;
import java.util.Optional;

@Service
public class TicketService {

    @Autowired
    private TicketRepository ticketRepository;

    public Ticket generateTicket(String bookingId) {
        // Check if ticket already exists
        Optional<Ticket> existingTicket = ticketRepository.findByBookingId(bookingId);
        if (existingTicket.isPresent()) {
            return existingTicket.get();
        }

        // Generate QR code data (can include booking ID and other relevant info)
        String qrCodeData = "BOOKING:" + bookingId + ":TIMESTAMP:" + System.currentTimeMillis();
        
        // Generate QR code image
        String qrCodeImageUrl = generateQRCodeImage(qrCodeData);

        // Create and save ticket
        Ticket ticket = new Ticket(bookingId, qrCodeData, qrCodeImageUrl);
        return ticketRepository.save(ticket);
    }

    public Optional<Ticket> getTicketByBookingId(String bookingId) {
        return ticketRepository.findByBookingId(bookingId);
    }

    public Optional<Ticket> getTicketById(String ticketId) {
        return ticketRepository.findById(ticketId);
    }

    private String generateQRCodeImage(String qrCodeData) {
        try {
            ByteArrayOutputStream stream = QRCode.from(qrCodeData)
                    .withSize(300, 300)
                    .stream();
            
            byte[] qrCodeBytes = stream.toByteArray();
            return "data:image/png;base64," + Base64.getEncoder().encodeToString(qrCodeBytes);
        } catch (Exception e) {
            throw new RuntimeException("Failed to generate QR code", e);
        }
    }
}
