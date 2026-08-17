package com.fxec.smartparkingsystem.parking;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ParkingTicketRepository extends JpaRepository<ParkingTicket, Long> {
    List<ParkingTicket> findByUserIdOrderByCheckInTimeDesc(Long userId);
}