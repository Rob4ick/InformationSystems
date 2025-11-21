package com.example.model;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.*;
import org.hibernate.annotations.Check;
import org.springframework.format.annotation.DateTimeFormat;

import java.time.LocalDate;

@Setter
@Getter
@AllArgsConstructor
@RequiredArgsConstructor
public class Vehicle {
    private long id;
    private String name;
    private Coordinates coordinates;

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd")
    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
    private LocalDate creationDate;
    private VehicleType type;

    @Check(constraints = "engine_power > 0")
    private double enginePower;

    @Check(constraints = "number_of_wheels > 0")
    private int numberOfWheels;

    @Check(constraints = "capacity > 0")
    private Double capacity;

    @Check(constraints = "distance_travelled > 0")
    private long distanceTravelled;

    @Check(constraints = "fuel_consumption > 0")
    private float fuelConsumption;
    private FuelType fuelType;

    @Override
    public String toString() {
        return "Vehicle{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", coordinates=" + coordinates +
                ", creationDate=" + creationDate +
                ", type=" + type +
                ", enginePower=" + enginePower +
                ", numberOfWheels=" + numberOfWheels +
                ", capacity=" + capacity +
                ", distanceTravelled=" + distanceTravelled +
                ", fuelConsumption=" + fuelConsumption +
                ", fuelType=" + fuelType +
                '}';
    }
}
