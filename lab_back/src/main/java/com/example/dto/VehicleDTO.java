package com.example.dto;

import com.example.model.Coordinates;
import com.example.model.FuelType;
import com.example.model.Vehicle;
import com.example.model.VehicleType;
import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@RequiredArgsConstructor
public class VehicleDTO {
    private Long id;

    @NotBlank
    private String name;

    @Valid
    @NotNull
    private CoordinatesDTO coordinates;

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd")
    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
    private LocalDate creationDate;

    @NotNull
    private VehicleType type;

    @Positive
    private double enginePower;

    @Positive
    private int numberOfWheels;

    @NotNull
    @Positive
    private Double capacity;

    @Positive
    private long distanceTravelled;

    @Positive
    private float fuelConsumption;

    @NotNull
    private FuelType fuelType;

    public Vehicle toVehicle() {
        return new Vehicle(id, name, new Coordinates(coordinates.x(), coordinates.y()), creationDate, type, enginePower, numberOfWheels, capacity, distanceTravelled, fuelConsumption, fuelType);
    }
}
