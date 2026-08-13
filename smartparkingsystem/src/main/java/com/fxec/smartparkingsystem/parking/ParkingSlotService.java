package com.fxec.smartparkingsystem.parking;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ParkingSlotService {

    @Autowired
    private ParkingSlotRepository slotRepository;

    @Autowired
    private ParkingTicketRepository ticketRepository;

    public ParkingSlot addSlot(Long enterpriseId, ParkingSlot slot) {
        slot.setEnterpriseId(enterpriseId);
        slot.setStatus("FREE");
        return slotRepository.save(slot);
    }

    public List<ParkingSlot> getAllSlots() {
        return slotRepository.findAll();
    }

    // --- NEW SERVICE METHOD TO FETCH SINGLE SLOT ---
    public ParkingSlot getSlotById(Long id) {
        return slotRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Parking slot not found with id: " + id));
    }

    public List<ParkingSlot> getSlotsByEnterprise(Long enterpriseId) {
        return slotRepository.findByEnterpriseId(enterpriseId);
    }

    public List<ParkingSlot> getFreeSlots() {
        return slotRepository.findByStatus("FREE");
    }

    public void deleteSlot(Long id) {
        slotRepository.deleteById(id);
    }

    public ParkingTicket checkIn(Long slotId, String vehicleNumber, String ownerName) {
        ParkingSlot slot = getSlotById(slotId);
        if (!"FREE".equalsIgnoreCase(slot.getStatus())) {
            throw new RuntimeException("Selected parking slot is already occupied!");
        }

        slot.setStatus("OCCUPIED");
        slotRepository.save(slot);

        ParkingTicket ticket = new ParkingTicket();
        ticket.setVehicleNumber(vehicleNumber);
        ticket.setOwnerName(ownerName);
        ticket.setCheckInTime(LocalDateTime.now());
        ticket.setSlot(slot);
        
        return ticketRepository.save(ticket);
    }

    public ParkingTicket checkOut(Long ticketId) {
        ParkingTicket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found with id: " + ticketId));
        
        ticket.setCheckOutTime(LocalDateTime.now());
        
        ParkingSlot slot = ticket.getSlot();
        if (slot != null) {
            slot.setStatus("FREE");
            slotRepository.save(slot);
        }

        return ticketRepository.save(ticket);
    }
}