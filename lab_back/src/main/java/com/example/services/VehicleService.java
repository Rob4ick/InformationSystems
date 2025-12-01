package com.example.services;

import com.example.dao.VehicleDAO;
import com.example.model.FuelType;
import com.example.model.Vehicle;
import com.example.model.VehicleType;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class VehicleService {
    private final VehicleDAO vehicleDAO;

    public Vehicle create(Vehicle vehicle) {
        vehicleDAO.create(vehicle);
        return vehicle;
    }

    public List<Vehicle> readAll() {
        return vehicleDAO.findAll();
    }

    public void update(long id, Vehicle vehicle) {
        vehicle.setId(id);
        vehicleDAO.update(vehicle);
    }

    public void delete(long id) {
        vehicleDAO.deleteById(id);
    }

    public Vehicle getById(long id) {
        return (Vehicle) vehicleDAO.getById(id);
    }

    public int countVehicleWithLowFuelConsumption(float fuelConsumption) {
        return vehicleDAO.countVehicleWithLowFuelConsumption(fuelConsumption);
    }

    public List<Vehicle> getVehiclesWithHighFuelConsumption(float fuelConsumption) {
        return vehicleDAO.getVehiclesWithHighFuelConsumption(fuelConsumption);
    }

    public List<FuelType> getUniqueFuelTypes() {
        return vehicleDAO.getUniqueFuelTypes();
    }

    public List<Vehicle> getVehicleByType(VehicleType type) {
        return vehicleDAO.getVehiclesByType(type);
    }

    public boolean resetVehicleDistanceTravelled(int id) {
        return vehicleDAO.resetVehicleDistanceTravelled(id);
    }
}
