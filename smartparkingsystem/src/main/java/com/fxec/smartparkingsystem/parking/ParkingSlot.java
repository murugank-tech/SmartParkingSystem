package com.fxec.smartparkingsystem.parking;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "parking_slots")
public class ParkingSlot {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String slotNumber;
    private String vehicleType;
    private String status;
    private Long enterpriseId;
    private Long floorId;
    private Double hourlyRate = 30.0;

    @OneToMany(mappedBy = "slot", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private List<ParkingTicket> tickets = new ArrayList<>();

    @Transient
    private String enterpriseName;

    @Transient
    private String enterpriseEmail;

    @Transient
    private String floorName;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSlotNumber() { return slotNumber; }
    public void setSlotNumber(String slotNumber) { this.slotNumber = slotNumber; }

    public String getVehicleType() { return vehicleType; }
    public void setVehicleType(String vehicleType) { this.vehicleType = vehicleType; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Long getEnterpriseId() { return enterpriseId; }
    public void setEnterpriseId(Long enterpriseId) { this.enterpriseId = enterpriseId; }

    public List<ParkingTicket> getTickets() { return tickets; }
    public void setTickets(List<ParkingTicket> tickets) { this.tickets = tickets; }

    public String getEnterpriseName() { return enterpriseName; }
    public void setEnterpriseName(String enterpriseName) { this.enterpriseName = enterpriseName; }

    public String getEnterpriseEmail() { return enterpriseEmail; }
    public void setEnterpriseEmail(String enterpriseEmail) { this.enterpriseEmail = enterpriseEmail; }

    public Long getFloorId() { return floorId; }
    public void setFloorId(Long floorId) { this.floorId = floorId; }

    public Double getHourlyRate() { return hourlyRate; }
    public void setHourlyRate(Double hourlyRate) { this.hourlyRate = hourlyRate; }

    public String getFloorName() { return floorName; }
    public void setFloorName(String floorName) { this.floorName = floorName; }
}