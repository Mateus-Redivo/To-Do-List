package com.todolist.api;

import com.todolist.api.dto.TaskRequest;
import com.todolist.api.dto.TaskResponse;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.resttestclient.autoconfigure.AutoConfigureRestTestClient;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.client.RestTestClient;

/** Sobe a aplicação inteira e chama a API como um cliente de verdade. */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureRestTestClient
@ActiveProfiles("test")
class ApiIntegrationTest {

    @Autowired
    private RestTestClient client;

    @Test
    @DisplayName("fluxo completo: criar, alternar, atualizar e remover")
    void crud() {
        TaskResponse created = client.post().uri("/api/tasks")
                .body(new TaskRequest("Integração", null, null))
                .exchange()
                .expectStatus().isCreated()
                .expectBody(TaskResponse.class)
                .returnResult().getResponseBody();
        String uri = "/api/tasks/" + created.id();

        client.patch().uri(uri + "/toggle").exchange()
                .expectStatus().isOk()
                .expectBody().jsonPath("$.completed").isEqualTo(true);

        client.put().uri(uri).body(new TaskRequest("Renomeada", null, null)).exchange()
                .expectStatus().isOk();

        client.get().uri(uri).exchange()
                .expectBody()
                .jsonPath("$.title").isEqualTo("Renomeada")
                .jsonPath("$.completed").isEqualTo(true);

        client.delete().uri(uri).exchange().expectStatus().isNoContent();
        client.get().uri(uri).exchange().expectStatus().isNotFound();
    }

    @Test
    @DisplayName("endereço inexistente responde 404")
    void unknownRoute() {
        client.get().uri("/api/nao-existe").exchange()
                .expectStatus().isNotFound()
                .expectBody().jsonPath("$.detail").isEqualTo("Endereço não encontrado");
    }

    @Test
    @DisplayName("Content-Type errado responde 415")
    void wrongContentType() {
        client.post().uri("/api/tasks").contentType(MediaType.TEXT_PLAIN).body("x").exchange()
                .expectStatus().isEqualTo(415)
                .expectBody().jsonPath("$.detail").isEqualTo("Formato não suportado. Envie application/json");
    }

    @Test
    @DisplayName("método não permitido responde 405")
    void methodNotAllowed() {
        client.delete().uri("/api/tasks").exchange()
                .expectStatus().isEqualTo(405)
                .expectBody().jsonPath("$.detail").isEqualTo("Método HTTP não permitido neste endereço");
    }

    @Test
    @DisplayName("JSON inválido responde 400")
    void malformedJson() {
        client.post().uri("/api/tasks").contentType(MediaType.APPLICATION_JSON).body("{").exchange()
                .expectStatus().isBadRequest()
                .expectBody().jsonPath("$.detail").isEqualTo("Corpo da requisição ausente ou com JSON inválido");
    }

    @Test
    @DisplayName("id que não é número responde 400")
    void invalidId() {
        client.get().uri("/api/tasks/abc").exchange()
                .expectStatus().isBadRequest()
                .expectBody().jsonPath("$.detail").isEqualTo("Parâmetro da URL com valor inválido");
    }

    @Test
    @DisplayName("documentação OpenAPI traz a versão do pom.xml e os endpoints")
    void apiDocs() {
        client.get().uri("/v3/api-docs").exchange()
                .expectStatus().isOk()
                .expectBody()
                .jsonPath("$.info.version").isEqualTo("2.0.0")
                .jsonPath("$.paths['/api/tasks/{id}/toggle']").exists()
                .jsonPath("$.paths['/api/tasks/{id}'].get.responses['404']").exists();

        client.get().uri("/swagger-ui/index.html").exchange().expectStatus().isOk();
    }
}
