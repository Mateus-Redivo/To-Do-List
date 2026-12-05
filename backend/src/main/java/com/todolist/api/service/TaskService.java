package com.todolist.api.service;

import com.todolist.api.dto.TaskRequest;
import com.todolist.api.dto.TaskResponse;
import com.todolist.api.exceptions.TaskNotFoundException;
import com.todolist.api.mapper.TaskMapper;
import com.todolist.api.model.Task;
import com.todolist.api.repository.TaskRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/** Regras de negócio. Cada método público roda dentro de uma transação. */
@Service
@Transactional
public class TaskService {

    private final TaskRepository repository;
    private final TaskMapper mapper;

    public TaskService(TaskRepository repository, TaskMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    @Transactional(readOnly = true)
    public List<TaskResponse> findAll() {
        return repository.findAll(Sort.by("id"))
                .stream()
                .map(mapper::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public TaskResponse findById(Long id) {
        return mapper.toResponse(getTask(id));
    }

    public TaskResponse create(TaskRequest request) {
        Task task = repository.save(mapper.toEntity(request));
        return mapper.toResponse(task);
    }

    public TaskResponse update(Long id, TaskRequest request) {
        Task task = getTask(id);
        mapper.updateEntity(task, request);
        // Não precisa de save(): ao fim da transação o JPA grava o que mudou (dirty checking)
        return mapper.toResponse(task);
    }

    public TaskResponse toggle(Long id) {
        Task task = getTask(id);
        task.setCompleted(!task.isCompleted());
        return mapper.toResponse(task);
    }

    public void delete(Long id) {
        repository.delete(getTask(id));
    }

    private Task getTask(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new TaskNotFoundException(id));
    }
}
