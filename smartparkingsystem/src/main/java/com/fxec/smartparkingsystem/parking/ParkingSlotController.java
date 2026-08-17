package com.fxec.smartparkingsystem.parking;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/parking")
@CrossOrigin(origins = "*")
public class ParkingSlotController {

    @Autowired
    private ParkingSlotService service;

    @PostMapping("/floors/{enterpriseId}")
    public ResponseEntity<ParkingFloor> addFloor(@PathVariable Long enterpriseId, @RequestBody ParkingFloor floor) {
        return ResponseEntity.ok(service.addFloor(enterpriseId, floor));
    }

    @GetMapping("/floors/{enterpriseId}")
    public ResponseEntity<List<ParkingFloor>> getFloorsByEnterprise(@PathVariable Long enterpriseId) {
        return ResponseEntity.ok(service.getFloorsByEnterprise(enterpriseId));
    }

    @DeleteMapping("/floors/{floorId}")
    public ResponseEntity<Void> deleteFloor(@PathVariable Long floorId) {
        service.deleteFloor(floorId);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/slots/{enterpriseId}")
    public ResponseEntity<ParkingSlot> addSlot(@PathVariable Long enterpriseId, @RequestBody ParkingSlot slot) {
        return ResponseEntity.ok(service.addSlot(enterpriseId, slot));
    }

    @GetMapping("/slots")
    public ResponseEntity<List<ParkingSlot>> getAllSlots() {
        return ResponseEntity.ok(service.getAllSlots());
    }

    @GetMapping("/slots/with-enterprise")
    public ResponseEntity<List<ParkingSlot>> getAllSlotsWithEnterprise() {
        return ResponseEntity.ok(service.getAllSlotsWithEnterprise());
    }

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
            @RequestParam String ownerName,
            @RequestParam(required = false) Long userId) {
        return ResponseEntity.ok(service.checkIn(slotId, vehicleNumber, ownerName, userId));
    }

    @PostMapping("/checkout/{ticketId}")
    public ResponseEntity<ParkingTicket> checkOut(@PathVariable Long ticketId) {
        return ResponseEntity.ok(service.checkOut(ticketId));
    }

    @GetMapping("/tickets/user/{userId}")
    public ResponseEntity<List<ParkingTicket>> getUserTickets(@PathVariable Long userId) {
        return ResponseEntity.ok(service.getTicketsByUserId(userId));
    }
}