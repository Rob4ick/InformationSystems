package com.example.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

import java.util.Map;

@Getter
@RequiredArgsConstructor
@AllArgsConstructor
public class ApiErrorResponse {
    private final HttpStatus status;
    private final String exceptionName ;
    private final String description;
    private Map<String, String> errors;
}