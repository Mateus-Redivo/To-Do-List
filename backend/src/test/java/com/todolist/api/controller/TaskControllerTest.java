package com.todolist.api.controller;

import com.todolist.api.dto.TaskResponse;
import com.todolist.api.exceptions.TaskNotFoundException;
import com.todolist.api.service.TaskService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.dao.OptimisticLockingFailureException;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** Sobe apenas a camada web; o service é simulado. */
@WebMvcTest(TaskController.class)
class TaskControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private TaskService service;

    @Test
    @DisplayName("POST válido responde 201 com a tarefa criada")
    void create() throws Exception {
        when(service.create(any())).thenReturn(new TaskResponse(1L, "Nova", null, false));

        mockMvc.perform(post("/api/tasks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"title": "Nova"}"""))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1));
    }

    @Test
    @DisplayName("POST sem título responde 400 e indica o campo")
    void createInvalid() throws Exception {
        mockMvc.perform(post("/api/tasks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"title": ""}"""))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.title").value("O título é obrigatório"));

        verifyNoInteractions(service);
    }

    @Test
    @DisplayName("tarefa inexistente responde 404")
    void notFound() throws Exception {
        when(service.findById(99L)).thenThrow(new TaskNotFoundException(99L));

        mockMvc.perform(get("/api/tasks/99"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.detail").value("Tarefa 99 não encontrada"));
    }

    @Test
    @DisplayName("alteração simultânea responde 409")
    void conflict() throws Exception {
        when(service.toggle(1L)).thenThrow(new OptimisticLockingFailureException("versão antiga"));

        mockMvc.perform(patch("/api/tasks/1/toggle"))
                .andExpect(status().isConflict());
    }

    @Test
    @DisplayName("erro inesperado responde 500 sem expor detalhes")
    void unexpectedError() throws Exception {
        when(service.findAll()).thenThrow(new IllegalStateException("segredo interno"));

        mockMvc.perform(get("/api/tasks"))
                .andExpect(status().isInternalServerError())
                .andExpect(jsonPath("$.detail").value("Erro interno no servidor. Tente novamente."));
    }
}
