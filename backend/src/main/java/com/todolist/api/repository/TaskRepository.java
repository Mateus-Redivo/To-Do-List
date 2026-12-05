package com.todolist.api.repository;

import com.todolist.api.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;

// O Spring Data cria a implementação sozinho: save, findAll, findById, delete...
public interface TaskRepository extends JpaRepository<Task, Long> {
}
