package com.mangaimart.model;

public record CartItem(
        int id,
        int productId,
        String name,
        int price,
        String boutiqueName,
        String gradient1,
        String gradient2,
        String size,
        int qty
) {}
