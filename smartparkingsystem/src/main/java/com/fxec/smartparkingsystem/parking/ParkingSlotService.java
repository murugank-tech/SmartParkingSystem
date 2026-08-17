package com.fxec.smartparkingsystem.parking;

import com.fxec.smartparkingsystem.user.User;
import com.fxec.smartparkingsystem.user.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class ParkingSlotService {

    @Autowired
    private ParkingSlotRepository slotRepository;

    @Autowired
    private ParkingTicketRepository ticketRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ParkingFloorRepository floorRepository;

    public ParkingFloor addFloor(Long enterpriseId, ParkingFloor floor) {
        floor.setEnterpriseId(enterpriseId);
        return floorRepository.save(floor);
    }

    public List<ParkingFloor> getFloorsByEnterprise(Long enterpriseId) {
        return floorRepository.findByEnterpriseId(enterpriseId);
    }

    public void deleteFloor(Long floorId) {
        floorRepository.deleteById(floorId);
    }

    public ParkingSlot addSlot(Long enterpriseId, ParkingSlot slot) {
        slot.setEnterpriseId(enterpriseId);
        slot.setStatus("FREE");
        
        if (slot.getHourlyRate() == null) {
            Optional<User> enterprise = userRepository.findById(enterpriseId);
            enterprise.ifPresent(u -> slot.setHourlyRate(u.getBaseHourlyRate()));
        }
        
        return slotRepository.save(slot);
    }

    public List<ParkingSlot> getAllSlots() {
        return slotRepository.findAll();
    }

    public List<ParkingSlot> getAllSlotsWithEnterprise() {
        List<ParkingSlot> slots = slotRepository.findAll();
        for (ParkingSlot slot : slots) {
            if (slot.getEnterpriseId() != null) {
                Optional<User> user = userRepository.findById(slot.getEnterpriseId());
                user.ifPresent(u -> {
                    slot.setEnterpriseName(u.getEnterpriseName());
                    slot.setEnterpriseEmail(u.getEmail());
                });
            }
            if (slot.getFloorId() != null) {
                Optional<ParkingFloor> floor = floorRepository.findById(slot.getFloorId());
                floor.ifPresent(f -> slot.setFloorName(f.getFloorName()));
            }
        }
        return slots;
    }

    public ParkingSlot getSlotById(Long id) {
        return slotRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Parking slot not found with id: " + id));
    }

    public List<ParkingSlot> getSlotsByEnterprise(Long enterpriseId) {
        List<ParkingSlot> slots = slotRepository.findByEnterpriseId(enterpriseId);
        for (ParkingSlot slot : slots) {
            if (slot.getFloorId() != null) {
                Optional<ParkingFloor> floor = floorRepository.findById(slot.getFloorId());
                floor.ifPresent(f -> slot.setFloorName(f.getFloorName()));
            }
        }
        return slots;
    }

    public List<ParkingSlot> getFreeSlots() {
        return slotRepository.findByStatus("FREE");
    }

    public void deleteSlot(Long id) {
        slotRepository.deleteById(id);
    }

    public ParkingTicket checkIn(Long slotId, String vehicleNumber, String ownerName, Long userId) {
        ParkingSlot slot = getSlotById(slotId);
        if (!"FREE".equalsIgnoreCase(slot.getStatus())) {
            throw new RuntimeException("Selected parking slot is already occupied!");
        }

        slot.setStatus("OCCUPIED");
        slotRepository.save(slot);

        ParkingTicket ticket = new ParkingTicket();
        ticket.setTicketCode("SP-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        ticket.setUserId(userId);
        ticket.setVehicleNumber(vehicleNumber);
        ticket.setOwnerName(ownerName);
        ticket.setCheckInTime(LocalDateTime.now());
        ticket.setSlot(slot);
        ticket.setStatus("ACTIVE");
        ticket.setPaymentStatus("PENDING");
        
        return ticketRepository.save(ticket);
    }

    public ParkingTicket checkOut(Long ticketId) {
        ParkingTicket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found with id: " + ticketId));
        
        ticket.setCheckOutTime(LocalDateTime.now());
        ticket.setStatus("COMPLETED");
        ticket.setPaymentStatus("PAID");
        
        long minutes = java.time.Duration.between(ticket.getCheckInTime(), ticket.getCheckOutTime()).toMinutes();
        double hours = Math.max(1, Math.ceil(minutes / 60.0));
        
        ParkingSlot slot = ticket.getSlot();
        double ratePerHour = slot != null && slot.getHourlyRate() != null ? slot.getHourlyRate() : 30.0;
        
        if (slot != null) {
            slot.setStatus("FREE");
            slotRepository.save(slot);
        }
        
        ticket.setFinalFee(hours * ratePerHour);

        return ticketRepository.save(ticket);
    }

    public List<ParkingTicket> getTicketsByUserId(Long userId) {
        return ticketRepository.findByUserIdOrderByCheckInTimeDesc(userId);
    }
}