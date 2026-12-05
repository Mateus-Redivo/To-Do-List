package com.todolist.api.mapper;

import com.todolist.api.dto.TaskRequest;
import com.todolist.api.dto.TaskResponse;
import com.todolist.api.model.Task;
import org.springframework.stereotype.Component;

/** Converte, campo a campo, entre a entidade (banco) e os DTOs (API). */
@Component
public class TaskMapper {

    public TaskResponse toResponse(Task task) {
        return new TaskResponse(
                task.getId(),
                task.getTitle(),
                task.getDescription(),
                task.isCompleted());
    }

    public Task toEntity(TaskRequest request) {
        Task task = new Task(request.title(), request.description());
        task.setCompleted(Boolean.TRUE.equals(request.completed()));
        return task;
    }

    public void updateEntity(Task task, TaskRequest request) {
        task.setTitle(request.title());
        task.setDescription(request.description());
        if (request.completed() != null) {
            task.setCompleted(request.completed());
        }
    }
}
