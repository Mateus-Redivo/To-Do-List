package com.todolist.api.mapper;

import com.todolist.api.dto.TaskRequest;
import com.todolist.api.model.Task;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class TaskMapperTest {

    private final TaskMapper mapper = new TaskMapper();

    @Test
    @DisplayName("converte o request em entidade; completed ausente vira false")
    void toEntity() {
        Task task = mapper.toEntity(new TaskRequest("Título", "Descrição", null));

        assertEquals("Título", task.getTitle());
        assertEquals("Descrição", task.getDescription());
        assertFalse(task.isCompleted());
    }

    @Test
    @DisplayName("converte a entidade em response")
    void toResponse() {
        Task task = new Task("Título", "Descrição");
        task.setCompleted(true);

        var response = mapper.toResponse(task);

        assertEquals("Título", response.title());
        assertEquals("Descrição", response.description());
        assertTrue(response.completed());
    }

    @Test
    @DisplayName("na atualização, completed ausente mantém o valor atual")
    void updateEntityKeepsCompleted() {
        Task task = new Task("Antigo", null);
        task.setCompleted(true);

        mapper.updateEntity(task, new TaskRequest("Novo", null, null));

        assertEquals("Novo", task.getTitle());
        assertTrue(task.isCompleted());
    }
}
