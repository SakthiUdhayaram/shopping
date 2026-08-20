package com.mangaimart.model;

public record ChatMessage(int id, int boutiqueId, String sender, String text, String createdAt) {}
