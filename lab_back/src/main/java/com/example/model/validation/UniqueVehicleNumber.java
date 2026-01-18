package com.example.model.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Target({ElementType.TYPE})
@Retention(RetentionPolicy.RUNTIME)
@Constraint(validatedBy = UniqueVehicleNumberValidator.class)
public @interface UniqueVehicleNumber {
    String message() default "Транспортное средство с таким номером уже зарегистрировано";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}
