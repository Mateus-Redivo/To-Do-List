package com.todolist.api.controller;

import com.todolist.api.dto.TaskRequest;
import com.todolist.api.dto.TaskResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ProblemDetail;

import java.util.List;

/** Documentação Swagger dos endpoints, separada para o controller ficar limpo. */
@Tag(name = "Tarefas", description = "Gerenciamento de tarefas")
public interface TaskControllerDocs {

    String PROBLEM_JSON = "application/problem+json";

    String INVALID_EXAMPLE = """
            {"status": 400, "title": "Bad Request", "detail": "Verifique os campos informados",
             "errors": {"title": "O título é obrigatório"}}""";

    String NOT_FOUND_EXAMPLE = """
            {"status": 404, "title": "Not Found", "detail": "Tarefa 99 não encontrada"}""";

    @Operation(summary = "Lista todas as tarefas")
    @ApiResponse(responseCode = "200", description = "Lista retornada")
    List<TaskResponse> findAll();

    @Operation(summary = "Busca uma tarefa pelo id")
    @ApiResponse(responseCode = "200", description = "Tarefa encontrada")
    @ApiResponse(responseCode = "404", description = "Tarefa não encontrada",
            content = @Content(mediaType = PROBLEM_JSON, schema = @Schema(implementation = ProblemDetail.class),
                    examples = @ExampleObject(NOT_FOUND_EXAMPLE)))
    TaskResponse findById(Long id);

    @Operation(summary = "Cria uma tarefa")
    @ApiResponse(responseCode = "201", description = "Tarefa criada")
    @ApiResponse(responseCode = "400", description = "Dados inválidos",
            content = @Content(mediaType = PROBLEM_JSON, schema = @Schema(implementation = ProblemDetail.class),
                    examples = @ExampleObject(INVALID_EXAMPLE)))
    TaskResponse create(TaskRequest request);

    @Operation(summary = "Atualiza uma tarefa")
    @ApiResponse(responseCode = "200", description = "Tarefa atualizada")
    @ApiResponse(responseCode = "400", description = "Dados inválidos",
            content = @Content(mediaType = PROBLEM_JSON, schema = @Schema(implementation = ProblemDetail.class),
                    examples = @ExampleObject(INVALID_EXAMPLE)))
    @ApiResponse(responseCode = "404", description = "Tarefa não encontrada",
            content = @Content(mediaType = PROBLEM_JSON, schema = @Schema(implementation = ProblemDetail.class),
                    examples = @ExampleObject(NOT_FOUND_EXAMPLE)))
    TaskResponse update(Long id, TaskRequest request);

    @Operation(summary = "Alterna entre concluída e pendente")
    @ApiResponse(responseCode = "200", description = "Estado alterado")
    @ApiResponse(responseCode = "404", description = "Tarefa não encontrada",
            content = @Content(mediaType = PROBLEM_JSON, schema = @Schema(implementation = ProblemDetail.class),
                    examples = @ExampleObject(NOT_FOUND_EXAMPLE)))
    TaskResponse toggle(Long id);

    @Operation(summary = "Remove uma tarefa")
    @ApiResponse(responseCode = "204", description = "Tarefa removida")
    @ApiResponse(responseCode = "404", description = "Tarefa não encontrada",
            content = @Content(mediaType = PROBLEM_JSON, schema = @Schema(implementation = ProblemDetail.class),
                    examples = @ExampleObject(NOT_FOUND_EXAMPLE)))
    void delete(Long id);
}
