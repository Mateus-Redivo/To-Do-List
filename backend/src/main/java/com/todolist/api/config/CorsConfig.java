package com.todolist.api.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * CORS: o navegador só deixa uma página chamar a API de outra origem se a API autorizar.
 * O app nativo não passa por essa regra.
 */
@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins(
                        "http://localhost:3000",  // web no Docker
                        "http://localhost:5173",  // web em desenvolvimento (Vite)
                        "http://localhost:8081")  // Expo no navegador
                .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE");
    }
}
