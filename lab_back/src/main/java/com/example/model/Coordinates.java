package com.example.model;

import lombok.*;
import org.hibernate.annotations.Check;

@Getter
@Setter
@AllArgsConstructor
@RequiredArgsConstructor
@Check(constraints = "x > -934 and y <= 149")
public class Coordinates {
    private Double x;
    private Integer y;
}
