package com.mangaimart.model;

public record Product(
        int id,
        String name,
        String category,
        int price,
        Integer mrp,
        int boutiqueId,
        String boutiqueName,
        String gradient1,
        String gradient2,
        String description
) {}
