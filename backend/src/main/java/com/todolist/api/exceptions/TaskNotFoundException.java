package com.todolist.api.exceptions;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

public class TaskNotFoundException extends ResponseStatusException {

    public TaskNotFoundException(Long id) {
        super(HttpStatus.NOT_FOUND, "Tarefa " + id + " não encontrada");
    }
}
