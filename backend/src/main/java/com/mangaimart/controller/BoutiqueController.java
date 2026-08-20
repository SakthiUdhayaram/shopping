package com.mangaimart.controller;

import com.mangaimart.model.Boutique;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/boutiques")
public class BoutiqueController {

    private final JdbcTemplate jdbc;

    public BoutiqueController(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @GetMapping
    public List<Boutique> listBoutiques() {
        return jdbc.query("SELECT * FROM boutiques ORDER BY id", (rs, i) -> new Boutique(
                rs.getInt("id"),
                rs.getString("name"),
                rs.getString("location"),
                rs.getDouble("rating"),
                rs.getString("color1"),
                rs.getString("color2")
        ));
    }
}
