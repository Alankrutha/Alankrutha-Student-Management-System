# Assignment 3 — Angular frontend connected to Spring Boot

Start the Spring Boot backend and PostgreSQL first, then:
```bash
npm install
npm start
```
Open http://localhost:4200. Angular uses `HttpClient` Observables to call `http://localhost:8080/api/students`. CORS is enabled for the local Angular development origin in the backend controller.
