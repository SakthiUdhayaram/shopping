package com.mangaimart.controller;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.web.bind.annotation.*;

import java.sql.PreparedStatement;
import java.sql.Statement;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final JdbcTemplate jdbc;

    public OrderController(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public record OrderRequest(String name, String phone, String address, String city, String pincode, String paymentMethod) {}

    @PostMapping
    public Map<String, Object> placeOrder(@RequestParam String sessionId, @RequestBody OrderRequest req) {
        List<Map<String, Object>> items = jdbc.queryForList("""
            SELECT c.id, c.product_id, p.name, p.price, c.size, c.qty
            FROM cart_items c JOIN products p ON p.id = c.product_id
            WHERE c.session_id = ?
        """, sessionId);

        if (items.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        int subtotal = items.stream().mapToInt(i -> (Integer) i.get("price") * (Integer) i.get("qty")).sum();
        int delivery = subtotal > 3000 ? 0 : 99;
        int total = subtotal + delivery;

        KeyHolder keyHolder = new GeneratedKeyHolder();
        jdbc.update(con -> {
            PreparedStatement ps = con.prepareStatement("""
                INSERT INTO orders (session_id, name, phone, address, city, pincode, payment_method, subtotal, delivery, total)
                VALUES (?,?,?,?,?,?,?,?,?,?)
            """, Statement.RETURN_GENERATED_KEYS);
            ps.setString(1, sessionId);
            ps.setString(2, req.name());
            ps.setString(3, req.phone());
            ps.setString(4, req.address());
            ps.setString(5, req.city());
            ps.setString(6, req.pincode());
            ps.setString(7, req.paymentMethod());
            ps.setInt(8, subtotal);
            ps.setInt(9, delivery);
            ps.setInt(10, total);
            return ps;
        }, keyHolder);

        int orderId = keyHolder.getKey().intValue();

        for (Map<String, Object> item : items) {
            jdbc.update("INSERT INTO order_items (order_id, product_id, name, price, qty, size) VALUES (?,?,?,?,?,?)",
                    orderId, item.get("product_id"), item.get("name"), item.get("price"), item.get("qty"), item.get("size"));
        }

        jdbc.update("DELETE FROM cart_items WHERE session_id = ?", sessionId);

        return Map.of(
                "orderId", "MM" + (100000 + orderId),
                "subtotal", subtotal,
                "delivery", delivery,
                "total", total,
                "status", "confirmed"
        );
    }

    @GetMapping
    public List<Map<String, Object>> listOrders(@RequestParam String sessionId) {
        return jdbc.queryForList("SELECT * FROM orders WHERE session_id = ? ORDER BY id DESC", sessionId);
    }
}
