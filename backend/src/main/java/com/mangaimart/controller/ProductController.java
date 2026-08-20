package com.mangaimart.controller;

import com.mangaimart.model.Product;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final JdbcTemplate jdbc;

    public ProductController(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private static final String BASE_SELECT = """
        SELECT p.*, b.name AS boutique_name FROM products p
        JOIN boutiques b ON b.id = p.boutique_id
    """;

    @GetMapping
    public List<Product> listProducts(@RequestParam(required = false) String category) {
        String sql = BASE_SELECT + (category != null && !category.equalsIgnoreCase("all")
                ? " WHERE p.category = ? ORDER BY p.id"
                : " ORDER BY p.id");

        if (category != null && !category.equalsIgnoreCase("all")) {
            return jdbc.query(sql, this::mapRow, category);
        }
        return jdbc.query(sql, this::mapRow);
    }

    @GetMapping("/{id}")
    public Product getProduct(@PathVariable int id) {
        List<Product> results = jdbc.query(BASE_SELECT + " WHERE p.id = ?", this::mapRow, id);
        if (results.isEmpty()) {
            throw new RuntimeException("Product not found: " + id);
        }
        return results.get(0);
    }

    private Product mapRow(java.sql.ResultSet rs, int rowNum) throws java.sql.SQLException {
        Integer mrp = rs.getObject("mrp") != null ? rs.getInt("mrp") : null;
        return new Product(
                rs.getInt("id"),
                rs.getString("name"),
                rs.getString("category"),
                rs.getInt("price"),
                mrp,
                rs.getInt("boutique_id"),
                rs.getString("boutique_name"),
                rs.getString("gradient1"),
                rs.getString("gradient2"),
                rs.getString("description")
        );
    }
}
