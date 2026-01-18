package com.example.services;

import com.example.dao.VehicleDAO;
import com.example.dto.VehicleDTO;
import com.example.model.FuelType;
import com.example.model.Vehicle;
import com.example.model.VehicleType;
import com.example.model.exceptions.ValidationException;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validator;
import lombok.AllArgsConstructor;
import org.hibernate.exception.LockAcquisitionException;
import org.springframework.dao.CannotAcquireLockException;
import org.springframework.dao.QueryTimeoutException;
import org.springframework.retry.annotation.Backoff;
import org.springframework.retry.annotation.Retryable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.sql.SQLException;
import java.util.*;

@Service
@AllArgsConstructor
public class VehicleService {
    private final Validator validator;
    private final VehicleDAO vehicleDAO;

    @Transactional(isolation = Isolation.SERIALIZABLE)
    @Retryable(
        value = {
            LockAcquisitionException.class, 
            CannotAcquireLockException.class,
            QueryTimeoutException.class,
            SQLException.class
        },
        maxAttempts = 3,
        backoff = @Backoff(delay = 100, multiplier = 2)
    )
    public Vehicle create(VehicleDTO vehicleDTO) {

        Set<ConstraintViolation<VehicleDTO>> violations = validator.validate(vehicleDTO);
        if (!violations.isEmpty()) {
            throw new ValidationException("Ошибка валидации");
        }

        Vehicle vehicle = vehicleDTO.toVehicle();
        Vehicle v = (Vehicle) vehicleDAO.create(vehicle);
        return v;
    }

    @Transactional
    public List<Vehicle> readAll() {
        return vehicleDAO.findAll();
    }

    @Transactional(isolation = Isolation.SERIALIZABLE)
    @Retryable(
        value = {
            LockAcquisitionException.class, 
            CannotAcquireLockException.class,
            QueryTimeoutException.class,
            SQLException.class
        },
        maxAttempts = 3,
        backoff = @Backoff(delay = 100, multiplier = 2)
    )
    public Vehicle update(long id, Vehicle vehicle) {
        vehicle.setId(id);
        return (Vehicle) vehicleDAO.update(vehicle);
    }

    @Transactional(isolation = Isolation.SERIALIZABLE)
    @Retryable(
            value = {
                    LockAcquisitionException.class,
                    CannotAcquireLockException.class,
                    QueryTimeoutException.class,
                    SQLException.class
            },
            maxAttempts = 3,
            backoff = @Backoff(delay = 100, multiplier = 2)
    )
    public void delete(long id) {
        vehicleDAO.deleteById(id);
    }

    @Transactional(isolation = Isolation.SERIALIZABLE, propagation = Propagation.REQUIRES_NEW)
    @Retryable(
        value = {
            LockAcquisitionException.class, 
            CannotAcquireLockException.class,
            QueryTimeoutException.class,
            SQLException.class
        },
        maxAttempts = 3,
        backoff = @Backoff(delay = 100, multiplier = 2)
    )
    public void saveAll(List<Vehicle> vehicles) {
        Map<Integer, List<String>> errors = new LinkedHashMap<>();
        Set<String> numbers = new LinkedHashSet<>();
        Map<String, Integer> numberToIndexMap = new HashMap<>();

        for (int i = 0; i < vehicles.size(); i++) {
            VehicleDTO dto = vehicles.get(i).toDTO();
            Set<ConstraintViolation<VehicleDTO>> violations = validator.validate(dto);

            String regNumber = dto.getRegistrationNumber();
            if (numbers.contains(regNumber)) {
                List<String> errList = new ArrayList<>();
                errList.add("registrationNumber: Дублирующееся значение. Первое вхождение в объекте №" + numberToIndexMap.get(regNumber));
                errors.put(i + 1, errList);
            } else {
                numbers.add(regNumber);
                numberToIndexMap.put(regNumber, i + 1);

                if (!violations.isEmpty()) {
                    List<String> errList = violations.stream()
                            .map(v -> v.getPropertyPath() + ": " + v.getMessage())
                            .toList();
                    errors.put(i + 1, errList);
                }
            }
        }
        if (!errors.isEmpty()) {
            StringBuilder sb = new StringBuilder("Ошибки валидации при импорте:\n\n");
            errors.forEach((index, errs) -> {
                sb.append("Объект №").append(index).append(":\n");
                errs.forEach(e -> sb.append(" - ").append(e).append("\n"));
                sb.append("\n");
            });
            throw new ValidationException(sb.toString());
        }
        vehicleDAO.saveAll(vehicles);
    }

    @Transactional
    public Vehicle getById(long id) {
        return (Vehicle) vehicleDAO.getById(id);
    }

    @Transactional
    public int countVehicleWithLowFuelConsumption(float fuelConsumption) {
        return vehicleDAO.countVehicleWithLowFuelConsumption(fuelConsumption);
    }

    @Transactional
    public List<Vehicle> getVehiclesWithHighFuelConsumption(float fuelConsumption) {
        return vehicleDAO.getVehiclesWithHighFuelConsumption(fuelConsumption);
    }

    @Transactional
    public List<FuelType> getUniqueFuelTypes() {
        return vehicleDAO.getUniqueFuelTypes();
    }

    @Transactional
    public List<Vehicle> getVehicleByType(VehicleType type) {
        return vehicleDAO.getVehiclesByType(type);
    }

    @Transactional
    public boolean resetVehicleDistanceTravelled(int id) {
        return vehicleDAO.resetVehicleDistanceTravelled(id);
    }
}
