package com.mangaimart.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class DatabaseInitializer implements CommandLineRunner {

    private final JdbcTemplate jdbc;

    public DatabaseInitializer(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @Override
    public void run(String... args) {
        createSchema();
        seedIfEmpty();
    }

    private void createSchema() {
        jdbc.execute("""
            CREATE TABLE IF NOT EXISTS boutiques (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                location TEXT NOT NULL,
                rating REAL NOT NULL,
                color1 TEXT NOT NULL,
                color2 TEXT NOT NULL
            )
        """);

        jdbc.execute("""
            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                category TEXT NOT NULL,
                price INTEGER NOT NULL,
                mrp INTEGER,
                boutique_id INTEGER NOT NULL,
                gradient1 TEXT NOT NULL,
                gradient2 TEXT NOT NULL,
                description TEXT NOT NULL,
                FOREIGN KEY (boutique_id) REFERENCES boutiques(id)
            )
        """);

        jdbc.execute("""
            CREATE TABLE IF NOT EXISTS cart_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                session_id TEXT NOT NULL,
                product_id INTEGER NOT NULL,
                size TEXT NOT NULL,
                qty INTEGER NOT NULL,
                FOREIGN KEY (product_id) REFERENCES products(id)
            )
        """);

        jdbc.execute("""
            CREATE TABLE IF NOT EXISTS chat_messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                boutique_id INTEGER NOT NULL,
                session_id TEXT NOT NULL,
                sender TEXT NOT NULL,
                text TEXT NOT NULL,
                created_at TEXT DEFAULT (datetime('now'))
            )
        """);

        jdbc.execute("""
            CREATE TABLE IF NOT EXISTS orders (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                session_id TEXT NOT NULL,
                name TEXT NOT NULL,
                phone TEXT NOT NULL,
                address TEXT NOT NULL,
                city TEXT NOT NULL,
                pincode TEXT NOT NULL,
                payment_method TEXT NOT NULL,
                subtotal INTEGER NOT NULL,
                delivery INTEGER NOT NULL,
                total INTEGER NOT NULL,
                status TEXT DEFAULT 'confirmed',
                created_at TEXT DEFAULT (datetime('now'))
            )
        """);

        jdbc.execute("""
            CREATE TABLE IF NOT EXISTS order_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                order_id INTEGER NOT NULL,
                product_id INTEGER NOT NULL,
                name TEXT NOT NULL,
                price INTEGER NOT NULL,
                qty INTEGER NOT NULL,
                size TEXT NOT NULL,
                FOREIGN KEY (order_id) REFERENCES orders(id)
            )
        """);
    }

    private void seedIfEmpty() {
        Integer boutiqueCount = jdbc.queryForObject("SELECT COUNT(*) FROM boutiques", Integer.class);
        if (boutiqueCount != null && boutiqueCount > 0) {
            return;
        }

        jdbc.update("INSERT INTO boutiques (name, location, rating, color1, color2) VALUES (?,?,?,?,?)",
                "Kanjeevaram House", "Chennai", 4.8, "#7A1F3D", "#5A1630");
        jdbc.update("INSERT INTO boutiques (name, location, rating, color1, color2) VALUES (?,?,?,?,?)",
                "Indigo Threads", "Jaipur", 4.9, "#2B3A67", "#1C2647");
        jdbc.update("INSERT INTO boutiques (name, location, rating, color1, color2) VALUES (?,?,?,?,?)",
                "Marigold Studio", "Coimbatore", 4.7, "#E8A33D", "#C9822A");
        jdbc.update("INSERT INTO boutiques (name, location, rating, color1, color2) VALUES (?,?,?,?,?)",
                "Chikankari Co.", "Lucknow", 4.9, "#639922", "#3B6D11");
        jdbc.update("INSERT INTO boutiques (name, location, rating, color1, color2) VALUES (?,?,?,?,?)",
                "Banarasi Weaves", "Varanasi", 4.6, "#993C1D", "#712B13");

        Object[][] products = {
            {"Handloom Kanjeevaram Silk Saree", "Sarees", 8999, 11999, 1, "#7A1F3D", "#E8A33D",
                "Pure mulberry silk with traditional temple border zari work, handwoven by master weavers in Kanchipuram."},
            {"Bandhani Cotton Kurta Set", "Kurta sets", 2499, 3199, 2, "#2B3A67", "#7F77DD",
                "Hand-tied bandhani print cotton kurta with matching palazzo, sourced from Jaipur artisans."},
            {"Block Print Straight Kurti", "Kurtis", 1299, null, 3, "#E8A33D", "#F0997B",
                "Hand block printed cotton kurti with a relaxed straight fit, perfect for everyday wear."},
            {"Chikankari Georgette Lehenga", "Lehengas", 12499, 15999, 4, "#639922", "#97C459",
                "Delicate Lucknawi chikankari embroidery on flowing georgette, with a matching dupatta."},
            {"Banarasi Silk Saree - Wedding Edition", "Sarees", 15999, 19999, 5, "#993C1D", "#D85A30",
                "Rich Banarasi silk saree with intricate zari brocade, woven for special occasions."},
            {"Ikat Print Anarkali Kurta", "Kurta sets", 2899, null, 2, "#2B3A67", "#5DCAA5",
                "Ikat print floor-length anarkali kurta set with dupatta, breathable cotton blend."},
            {"Embroidered A-line Kurti", "Kurtis", 1599, 1999, 3, "#E8A33D", "#7A1F3D",
                "Thread embroidered A-line kurti in soft rayon fabric, comfortable all-day wear."},
            {"Silk Blend Bridal Lehenga", "Lehengas", 18999, 23999, 1, "#7A1F3D", "#C9A34E",
                "Layered silk blend lehenga with hand embroidery, designed for bridal and reception wear."}
        };

        for (Object[] p : products) {
            jdbc.update("INSERT INTO products (name, category, price, mrp, boutique_id, gradient1, gradient2, description) VALUES (?,?,?,?,?,?,?,?)",
                    p[0], p[1], p[2], p[3], p[4], p[5], p[6], p[7]);
        }
    }
}
