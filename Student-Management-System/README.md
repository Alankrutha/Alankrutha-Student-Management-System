# Student Management System

Three progressive assignments from the provided workbook:
1. Angular frontend with in-memory student data.
2. Plain Spring Framework application (no Spring Boot), Java configuration and constructor injection.
3. Spring Boot REST API + PostgreSQL + Angular HTTP integration.

## Prerequisites
- Node.js 20.x and npm
- Angular CLI 18 (`npm install -g @angular/cli@18`)
- JDK 17 (recommended for Assignment 3); JDK 11 can be used for Assignment 2
- Maven 3.8+
- PostgreSQL 14+
- Git

## Run Assignment 1 (Angular only)
```bash
cd Assignment-1-Angular/student-management-ui
npm install
npm start
```
Open http://localhost:4200. Data is held in memory and resets after a full browser refresh, as expected for this assignment.

## Run Assignment 2 (Spring Framework, without Boot)
```bash
cd Assignment-2-Spring-Framework/student-management-spring
mvn clean package
mvn exec:java
```
This uses Spring Framework 5.3 and Java 11-compatible dependencies. It stores records in an in-memory ArrayList.

## Run Assignment 3 (Spring Boot + PostgreSQL + Angular)
1. Create the database:
```sql
CREATE DATABASE student_management;
```
2. Set database environment variables. Linux/macOS:
```bash
export DB_URL=jdbc:postgresql://localhost:5432/student_management
export DB_USERNAME=postgres
export DB_PASSWORD=your_password
```
Windows PowerShell:
```powershell
$env:DB_URL="jdbc:postgresql://localhost:5432/student_management"
$env:DB_USERNAME="postgres"
$env:DB_PASSWORD="your_password"
```
3. Start backend:
```bash
cd Assignment-3-Spring-Boot/student-management-api
mvn spring-boot:run
```
Backend: http://localhost:8080/api/students

4. In a second terminal start Angular:
```bash
cd Assignment-3-Spring-Boot/student-management-ui
npm install
npm start
```
Frontend: http://localhost:4200

## API endpoints
| Method | URL | Purpose |
|---|---|---|
| POST | `/api/students` | Create |
| GET | `/api/students` | List all |
| GET | `/api/students/{id}` | Get one |
| PUT | `/api/students/{id}` | Update |
| DELETE | `/api/students/{id}` | Delete |

Example POST JSON:
```json
{
  "fullName": "Rahul Sharma",
  "email": "rahul@example.com",
  "course": "Java",
  "age": 22
}
```

## GitHub submission
From the folder containing this README:
```bash
git init
git add .
git commit -m "Add all three student management assignments"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/Student-Management-System.git
git push -u origin main
```
Create the empty GitHub repository first. Replace `YOUR-USERNAME` with your GitHub username. Do not commit database passwords, `node_modules`, `target`, or IDE-specific files.

## Screenshots to capture
- Assignment 1: student list, add/edit form, search result.
- Assignment 2: console output showing add, list, search, update and delete.
- Assignment 3: Angular UI, successful API requests, and PostgreSQL student rows.

## Important
Read each assignment README before running it. Use your own database credentials locally; the sample configuration uses environment variables and does not contain real passwords.
