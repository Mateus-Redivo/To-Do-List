package com.todolist.api.repository;

import com.todolist.api.model.Task;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.test.context.ActiveProfiles;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Sobe apenas a camada JPA. Cada teste é desfeito (rollback) ao terminar. */
@DataJpaTest
@ActiveProfiles("test")
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
class TaskRepositoryTest {

    @Autowired
    private TaskRepository repository;

    @Test
    @DisplayName("salva e gera o id")
    void save() {
        Task saved = repository.saveAndFlush(new Task("Título", "Descrição"));

        assertNotNull(saved.getId());
        assertEquals("Título", repository.findById(saved.getId()).orElseThrow().getTitle());
    }

    @Test
    @DisplayName("grava a alteração sem chamar save (dirty checking)")
    void dirtyChecking() {
        Task task = repository.saveAndFlush(new Task("Título", null));

        task.setCompleted(true);
        repository.flush();

        assertTrue(repository.findById(task.getId()).orElseThrow().isCompleted());
    }

    @Test
    @DisplayName("remove")
    void delete() {
        Task task = repository.saveAndFlush(new Task("Título", null));

        repository.delete(task);
        repository.flush();

        assertEquals(0, repository.count());
    }
}
