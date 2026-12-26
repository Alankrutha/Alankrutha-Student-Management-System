# Assignment 2 — Spring Framework (without Spring Boot)

## Run
Requirements: JDK 11 or later and Maven.
```bash
mvn clean package
mvn exec:java
```

## Architecture
- `Student`: model class.
- `StudentRepository`: repository interface.
- `InMemoryStudentRepository`: ArrayList implementation.
- `StudentService`: business logic and validation.
- `AppConfig`: Spring Java configuration using `@Configuration` and `@Bean`.
- `Main`: starts `AnnotationConfigApplicationContext` and gets `StudentService` from Spring.

## Important concept
`StudentService` receives `StudentRepository` through its constructor. It does not instantiate the repository itself. Spring creates the repository bean and injects it into the service bean. This is constructor-based Dependency Injection.

This project deliberately does not use Spring Boot, REST endpoints or a database.
