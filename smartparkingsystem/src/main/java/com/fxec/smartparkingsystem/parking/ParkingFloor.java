package com.fxec.smartparkingsystem.parking;

import jakarta.persistence.*;

@Entity
@Table(name = "parking_floors")
public class ParkingFloor {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long enterpriseId;

    @Column(nullable = false)
    private String floorName;

    private Integer floorOrder = 1;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getEnterpriseId() { return enterpriseId; }
    public void setEnterpriseId(Long enterpriseId) { this.enterpriseId = enterpriseId; }

    public String getFloorName() { return floorName; }
    public void setFloorName(String floorName) { this.floorName = floorName; }

    public Integer getFloorOrder() { return floorOrder; }
    public void setFloorOrder(Integer floorOrder) { this.floorOrder = floorOrder; }
}
