# Assignment 3 — Spring Boot REST API + PostgreSQL

## Requirements
JDK 17+, Maven 3.8+, PostgreSQL.

## Database
Run in pgAdmin Query Tool:
```sql
CREATE DATABASE student_management;
```
Set `DB_URL`, `DB_USERNAME` and `DB_PASSWORD` environment variables. See the root README for Windows PowerShell commands. Never commit real passwords.

## Run
```bash
mvn clean spring-boot:run
```
API base URL: http://localhost:8080/api/students

## Endpoints
- `POST /api/students`
- `GET /api/students`
- `GET /api/students/{id}`
- `PUT /api/students/{id}`
- `DELETE /api/students/{id}`

The API validates name, email, course and age, rejects duplicate emails, and returns 404 for missing IDs.
