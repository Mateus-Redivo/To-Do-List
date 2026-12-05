package com.todolist.api.service;

import com.todolist.api.dto.TaskRequest;
import com.todolist.api.exceptions.TaskNotFoundException;
import com.todolist.api.mapper.TaskMapper;
import com.todolist.api.model.Task;
import com.todolist.api.repository.TaskRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Sort;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/** O repository é simulado (mock): aqui testamos apenas a regra de negócio. */
@ExtendWith(MockitoExtension.class)
class TaskServiceTest {

    @Mock
    private TaskRepository repository;

    @Spy
    private TaskMapper mapper;

    @InjectMocks
    private TaskService service;

    @Test
    @DisplayName("lista as tarefas ordenadas por id")
    void findAll() {
        when(repository.findAll(Sort.by("id"))).thenReturn(List.of(new Task("A", null), new Task("B", null)));

        var tasks = service.findAll();

        assertEquals(2, tasks.size());
        assertEquals("A", tasks.getFirst().title());
    }

    @Test
    @DisplayName("busca uma tarefa existente")
    void findById() {
        when(repository.findById(1L)).thenReturn(Optional.of(new Task("A", null)));

        assertEquals("A", service.findById(1L).title());
    }

    @Test
    @DisplayName("lança TaskNotFoundException quando o id não existe")
    void findByIdNotFound() {
        when(repository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(TaskNotFoundException.class, () -> service.findById(99L));
    }

    @Test
    @DisplayName("cria uma tarefa")
    void create() {
        when(repository.save(any(Task.class))).thenAnswer(call -> call.getArgument(0));

        var response = service.create(new TaskRequest("Nova", "Detalhe", null));

        assertEquals("Nova", response.title());
    }

    @Test
    @DisplayName("atualiza título e descrição")
    void update() {
        when(repository.findById(1L)).thenReturn(Optional.of(new Task("Antigo", null)));

        var response = service.update(1L, new TaskRequest("Novo", "Texto", null));

        assertEquals("Novo", response.title());
        assertEquals("Texto", response.description());
    }

    @Test
    @DisplayName("alterna o estado de conclusão")
    void toggle() {
        when(repository.findById(1L)).thenReturn(Optional.of(new Task("A", null)));

        assertTrue(service.toggle(1L).completed());
    }

    @Test
    @DisplayName("remove uma tarefa existente")
    void delete() {
        Task task = new Task("A", null);
        when(repository.findById(1L)).thenReturn(Optional.of(task));

        service.delete(1L);

        verify(repository).delete(task);
    }
}
