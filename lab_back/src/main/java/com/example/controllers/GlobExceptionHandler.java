package com.example.controllers;

import com.example.dto.ApiErrorResponse;
import com.example.model.exceptions.ValidationException;
import org.hibernate.exception.LockAcquisitionException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.orm.hibernate5.HibernateOptimisticLockingFailureException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Map;


@RestControllerAdvice
public class GlobExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<?> handle(MethodArgumentNotValidException ex) {
        return ResponseEntity.badRequest().body(
                ex.getBindingResult()
                        .getFieldErrors()
                        .stream()
                        .map(err -> err.getField() + ": " + err.getDefaultMessage())
                        .toList()
        );
    }

    @ExceptionHandler(ValidationException.class)
    public ResponseEntity<Map<String, String>> handleImportError(ValidationException e) {
        return ResponseEntity.badRequest().body(
                Map.of("error", e.getMessage())
        );
    }



    @ExceptionHandler(LockAcquisitionException.class)
    public ResponseEntity<Map<String, String>> handleImptError(LockAcquisitionException e) {
        return ResponseEntity.badRequest().body(
                Map.of("error", "Попробуйте ещё раз")
        );
    }

    @ExceptionHandler(HibernateOptimisticLockingFailureException.class)
    public ResponseEntity<Map<String, String>> handleImError(HibernateOptimisticLockingFailureException e) {
        return ResponseEntity.badRequest().body(
                Map.of("error", "Попробуйте ещё раз")
        );
    }

    @ExceptionHandler
    public ResponseEntity<ApiErrorResponse> handleException(Exception e) {
        return buildErrorResponse(HttpStatus.BAD_REQUEST, e, e.getMessage());
    }

    private ResponseEntity<ApiErrorResponse> buildErrorResponse(HttpStatus status, Exception e, String description) {
        ApiErrorResponse error = new ApiErrorResponse(status, e.getClass().getSimpleName(), description);
        return ResponseEntity.status(status).body(error);
    }
}
