package com.mangaimart.controller;

import com.mangaimart.model.CartItem;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final JdbcTemplate jdbc;

    public CartController(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private static final String JOIN_SELECT = """
        SELECT c.id, c.product_id, p.name, p.price, b.name AS boutique_name,
               p.gradient1, p.gradient2, c.size, c.qty
        FROM cart_items c
        JOIN products p ON p.id = c.product_id
        JOIN boutiques b ON b.id = p.boutique_id
        WHERE c.session_id = ?
        ORDER BY c.id
    """;

    @GetMapping
    public List<CartItem> getCart(@RequestParam String sessionId) {
        return jdbc.query(JOIN_SELECT, this::mapRow, sessionId);
    }

    @PostMapping
    public List<CartItem> addToCart(@RequestParam String sessionId, @RequestBody Map<String, Object> body) {
        int productId = (int) body.get("productId");
        String size = (String) body.getOrDefault("size", "M");

        Integer existingId;
        try {
            existingId = jdbc.queryForObject(
                    "SELECT id FROM cart_items WHERE session_id = ? AND product_id = ? AND size = ?",
                    (rs, i) -> rs.getInt("id"), sessionId, productId, size);
        } catch (EmptyResultDataAccessException e) {
            existingId = null;
        }

        if (existingId != null) {
            jdbc.update("UPDATE cart_items SET qty = qty + 1 WHERE id = ?", existingId);
        } else {
            jdbc.update("INSERT INTO cart_items (session_id, product_id, size, qty) VALUES (?,?,?,1)",
                    sessionId, productId, size);
        }
        return getCart(sessionId);
    }

    @PutMapping("/{id}")
    public List<CartItem> updateQty(@PathVariable int id, @RequestParam String sessionId, @RequestBody Map<String, Integer> body) {
        int delta = body.getOrDefault("delta", 0);
        jdbc.update("UPDATE cart_items SET qty = qty + ? WHERE id = ? AND session_id = ?", delta, id, sessionId);
        jdbc.update("DELETE FROM cart_items WHERE id = ? AND qty <= 0", id);
        return getCart(sessionId);
    }

    @DeleteMapping("/{id}")
    public List<CartItem> removeItem(@PathVariable int id, @RequestParam String sessionId) {
        jdbc.update("DELETE FROM cart_items WHERE id = ? AND session_id = ?", id, sessionId);
        return getCart(sessionId);
    }

    @DeleteMapping
    public List<CartItem> clearCart(@RequestParam String sessionId) {
        jdbc.update("DELETE FROM cart_items WHERE session_id = ?", sessionId);
        return getCart(sessionId);
    }

    private CartItem mapRow(java.sql.ResultSet rs, int rowNum) throws java.sql.SQLException {
        return new CartItem(
                rs.getInt("id"),
                rs.getInt("product_id"),
                rs.getString("name"),
                rs.getInt("price"),
                rs.getString("boutique_name"),
                rs.getString("gradient1"),
                rs.getString("gradient2"),
                rs.getString("size"),
                rs.getInt("qty")
        );
    }
}
