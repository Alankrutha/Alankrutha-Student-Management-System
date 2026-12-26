# Execution guide — read this first

## Which JDK?
- Assignment 2: Java 11-compatible Spring Framework 5.3.39. It also runs on newer JDKs.
- Assignment 3: Spring Boot 3.3.5 requires Java 17 or newer.

Check:
```bash
java -version
mvn -version
node -v
npm -v
```

## Run order
1. Run Assignment 1 independently to understand Angular components, forms and services.
2. Run Assignment 2 to see how Spring creates beans and injects the repository into the service.
3. Run PostgreSQL, then Assignment 3 backend, then Assignment 3 Angular frontend.

## PostgreSQL setup in pgAdmin
1. Open pgAdmin and connect to your local PostgreSQL server.
2. Right-click Databases > Create > Database.
3. Enter `student_management` and save.
4. Set the DB environment variables in the terminal before starting Spring Boot.

## Test API with Postman
POST `http://localhost:8080/api/students` with Body > raw > JSON:
```json
{"fullName":"Rahul Sharma","email":"rahul@example.com","course":"Java","age":22}
```
Then test GET `/api/students`, GET `/api/students/1`, PUT `/api/students/1` with a JSON body, and DELETE `/api/students/1`.

## GitHub upload
Create a new empty repository on GitHub named `Student-Management-System`. Open a terminal in the extracted project root and run:
```bash
git init
git add .
git status
git commit -m "Complete student management assignments"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/Student-Management-System.git
git push -u origin main
```
Check `git status` before committing. Ensure there are no passwords in files being uploaded.
