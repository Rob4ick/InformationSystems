package com.example.controllers;

import com.example.dto.ApiErrorResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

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

    @ExceptionHandler
    public ResponseEntity<ApiErrorResponse> handleException(Exception e) {
        return buildErrorResponse(HttpStatus.BAD_REQUEST, e, e.getMessage());
    }

    private ResponseEntity<ApiErrorResponse> buildErrorResponse(HttpStatus status, Exception e, String description) {
        ApiErrorResponse error = new ApiErrorResponse(status, e.getClass().getSimpleName(), description);
        return ResponseEntity.status(status).body(error);
    }
}
