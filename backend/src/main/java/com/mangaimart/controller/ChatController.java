package com.mangaimart.controller;

import com.mangaimart.model.ChatMessage;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Random;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    private final JdbcTemplate jdbc;
    private final Random random = new Random();

    private static final String[] AUTO_REPLIES = {
        "Thanks for reaching out! This piece is in stock and ready to ship within 2-3 days.",
        "Great question - we offer easy exchanges within 7 days of delivery.",
        "Yes, this comes in all sizes from S to XXL. Let us know if you need custom measurements.",
        "We deliver across India, usually within 4-6 business days depending on your location."
    };

    public ChatController(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @GetMapping("/{boutiqueId}")
    public List<ChatMessage> getHistory(@PathVariable int boutiqueId, @RequestParam String sessionId) {
        List<ChatMessage> history = jdbc.query(
                "SELECT * FROM chat_messages WHERE boutique_id = ? AND session_id = ? ORDER BY id",
                this::mapRow, boutiqueId, sessionId);

        if (history.isEmpty()) {
            jdbc.update("INSERT INTO chat_messages (boutique_id, session_id, sender, text) VALUES (?,?,?,?)",
                    boutiqueId, sessionId, "them", "Hi! Welcome to our boutique. Let us know if you have any questions about our pieces, sizing, or delivery.");
            return jdbc.query(
                    "SELECT * FROM chat_messages WHERE boutique_id = ? AND session_id = ? ORDER BY id",
                    this::mapRow, boutiqueId, sessionId);
        }
        return history;
    }

    @PostMapping("/{boutiqueId}")
    public List<ChatMessage> sendMessage(@PathVariable int boutiqueId, @RequestParam String sessionId, @RequestBody Map<String, String> body) {
        String text = body.get("text");
        jdbc.update("INSERT INTO chat_messages (boutique_id, session_id, sender, text) VALUES (?,?,?,?)",
                boutiqueId, sessionId, "me", text);

        String reply = AUTO_REPLIES[random.nextInt(AUTO_REPLIES.length)];
        jdbc.update("INSERT INTO chat_messages (boutique_id, session_id, sender, text) VALUES (?,?,?,?)",
                boutiqueId, sessionId, "them", reply);

        return jdbc.query(
                "SELECT * FROM chat_messages WHERE boutique_id = ? AND session_id = ? ORDER BY id",
                this::mapRow, boutiqueId, sessionId);
    }

    private ChatMessage mapRow(java.sql.ResultSet rs, int rowNum) throws java.sql.SQLException {
        return new ChatMessage(
                rs.getInt("id"),
                rs.getInt("boutique_id"),
                rs.getString("sender"),
                rs.getString("text"),
                rs.getString("created_at")
        );
    }
}
