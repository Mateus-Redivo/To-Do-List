package com.todolist.api.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** Informações exibidas no topo do Swagger UI. */
@Configuration
public class OpenApiConfig {

    @Bean
    OpenAPI todolistOpenAPI(@Value("${app.version}") String version) {
        return new OpenAPI().info(new Info()
                .title("To-Do List API")
                .description("API REST para gerenciamento de tarefas.")
                .version(version)
                .license(new License().name("MIT License").url("https://opensource.org/licenses/MIT")));
    }
}
