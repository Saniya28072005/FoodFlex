package com.foodapp.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Restaurant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String location;

    private String cuisine;

    private Double rating;

    private String imageUrl;
}