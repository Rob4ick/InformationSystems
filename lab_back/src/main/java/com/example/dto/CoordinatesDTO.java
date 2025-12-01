package com.example.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record CoordinatesDTO(@NotNull @Min(-936) Double x, @NotNull @Max(149) Integer y) {}
