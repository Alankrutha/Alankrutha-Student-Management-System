# Assignment 1 — Angular Frontend

## Run
```bash
npm install
npm start
```
Open http://localhost:4200.

## Included features
- Dashboard and total-student count
- Add and edit student form
- Required name, email format, course and age (16–100) validation
- Student table and empty state
- Search by name, email or course
- Delete confirmation
- StudentService keeps CRUD and search logic outside the component

## Test checklist
1. Add two students with valid data.
2. Try an invalid email and age below 16.
3. Search by name, email and course.
4. Edit one student's course.
5. Delete one student and confirm the prompt.
6. Search for a value that does not exist.

Data is intentionally in memory for this assignment and will reset after a full refresh.
