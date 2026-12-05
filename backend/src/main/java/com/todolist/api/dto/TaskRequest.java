package com.todolist.api.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/** Dados que o cliente envia para criar ou atualizar uma tarefa. */
public record TaskRequest(

        @Schema(example = "Estudar Spring Boot")
        @NotBlank(message = "O título é obrigatório")
        @Size(max = 100, message = "O título deve ter no máximo 100 caracteres")
        String title,

        @Schema(example = "Completar o tutorial")
        @Size(max = 500, message = "A descrição deve ter no máximo 500 caracteres")
        String description,

        // Boolean (e não boolean) para diferenciar "não enviado" de false
        @Schema(example = "false", description = "Se omitido na atualização, o valor atual é mantido")
        Boolean completed) {
}
