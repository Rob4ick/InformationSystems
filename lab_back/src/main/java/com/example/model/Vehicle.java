package com.example.model;

import com.example.dto.CoordinatesDTO;
import com.example.dto.VehicleDTO;
import lombok.*;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@RequiredArgsConstructor
public class Vehicle {
    private Long id;
    private String name;
    private Coordinates coordinates;
    private LocalDate creationDate;
    private VehicleType type;
    private double enginePower;
    private int numberOfWheels;
    private Double capacity;
    private long distanceTravelled;
    private float fuelConsumption;
    private String registrationNumber;
    private FuelType fuelType;

    public VehicleDTO toDTO() {
        return new VehicleDTO(id, name, new CoordinatesDTO(coordinates.getX(), coordinates.getY()), creationDate, type,
                enginePower, numberOfWheels, capacity, distanceTravelled, fuelConsumption, registrationNumber,
                fuelType);
    }
}
