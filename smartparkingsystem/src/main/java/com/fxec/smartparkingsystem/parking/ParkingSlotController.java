package com.fxec.smartparkingsystem.parking;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/parking")
@CrossOrigin(origins = "http://localhost:5173")
public class ParkingSlotController {

    @Autowired
    private ParkingSlotService service;

    @PostMapping("/slots/{enterpriseId}")
    public ResponseEntity<ParkingSlot> addSlot(@PathVariable Long enterpriseId, @RequestBody ParkingSlot slot) {
        return ResponseEntity.ok(service.addSlot(enterpriseId, slot));
    }

    @GetMapping("/slots")
    public ResponseEntity<List<ParkingSlot>> getAllSlots() {
        return ResponseEntity.ok(service.getAllSlots());
    }

    // --- NEW ENDPOINT TO FETCH A SINGLE SLOT BY ID ---
    @GetMapping("/slot/{id}")
    public ResponseEntity<ParkingSlot> getSlotById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getSlotById(id));
    }

    @GetMapping("/slots/enterprise/{enterpriseId}")
    public ResponseEntity<List<ParkingSlot>> getSlotsByEnterprise(@PathVariable Long enterpriseId) {
        return ResponseEntity.ok(service.getSlotsByEnterprise(enterpriseId));
    }

    @GetMapping("/slots/free")
    public ResponseEntity<List<ParkingSlot>> getFreeSlots() {
        return ResponseEntity.ok(service.getFreeSlots());
    }

    @DeleteMapping("/slots/{id}")
    public ResponseEntity<Void> deleteSlot(@PathVariable Long id) {
        service.deleteSlot(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/checkin/{slotId}")
    public ResponseEntity<ParkingTicket> checkIn(
            @PathVariable Long slotId,
            @RequestParam String vehicleNumber,
            @RequestParam String ownerName) {
        return ResponseEntity.ok(service.checkIn(slotId, vehicleNumber, ownerName));
    }

    @PostMapping("/checkout/{ticketId}")
    public ResponseEntity<ParkingTicket> checkOut(@PathVariable Long ticketId) {
        return ResponseEntity.ok(service.checkOut(ticketId));
    }
}