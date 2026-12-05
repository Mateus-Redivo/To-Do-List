# Etapa 1: compila o projeto
FROM maven:3.9-eclipse-temurin-25 AS build
WORKDIR /app
# Copiar o pom.xml antes do código aproveita o cache: as dependências só baixam quando ele muda
COPY pom.xml .
RUN mvn -B dependency:go-offline
COPY src ./src
RUN mvn -B clean package -DskipTests

# Etapa 2: imagem final, só com o Java e o .jar
FROM eclipse-temurin:25-jre
# curl é usado pelo healthcheck do docker-compose
RUN apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/*
WORKDIR /app
RUN useradd --system app
USER app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
