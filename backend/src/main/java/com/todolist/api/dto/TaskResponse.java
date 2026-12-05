package com.todolist.api.dto;

/** Dados que a API devolve ao cliente. */
public record TaskResponse(Long id, String title, String description, boolean completed) {
}
