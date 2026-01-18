package com.example.model.validation;

import com.example.dao.VehicleDAO;
import com.example.dto.VehicleDTO;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@RequiredArgsConstructor
public class UniqueVehicleNumberValidator implements ConstraintValidator<UniqueVehicleNumber, VehicleDTO> {

    private final VehicleDAO repository;

    @Override
    public void initialize(UniqueVehicleNumber constraint) {
    }

    @Override
    @Transactional(readOnly = true)
    public boolean isValid(VehicleDTO vehicleDTO, ConstraintValidatorContext context) {
        if (vehicleDTO.getRegistrationNumber() == null || vehicleDTO.getRegistrationNumber().trim().isEmpty()) {
            return true;
        }

        String normalized = vehicleDTO.getRegistrationNumber().replaceAll("\\s+", "").toUpperCase();
        boolean exists = repository.existsByVehicleNumberExcludingId(normalized, vehicleDTO.getId());

        if (exists) {
            String message = context.getDefaultConstraintMessageTemplate();

            context.disableDefaultConstraintViolation();
            context.buildConstraintViolationWithTemplate(message)
                    .addPropertyNode("registrationNumber")
                    .addConstraintViolation();
            return false;
        }
        return true;
    }
}