package com.training.student.service;

import java.util.List;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.Collectors;
import com.training.student.model.Student;
import com.training.student.repository.StudentRepository;

public class StudentService {
    private final StudentRepository repository;
    private final AtomicInteger nextId = new AtomicInteger(1);

    // Constructor injection: Spring supplies the repository dependency.
    public StudentService(StudentRepository repository) { this.repository = repository; }

    public Student registerStudent(String name, String email, String course, int age) {
        validate(name, email, course, age);
        Student student = new Student(nextId.getAndIncrement(), name.trim(), email.trim(), course.trim(), age);
        return repository.save(student);
    }
    public List<Student> getAllStudents() { return repository.findAll(); }
    public Optional<Student> findStudent(int id) { return repository.findById(id); }
    public List<Student> searchByCourse(String course) {
        return repository.findAll().stream()
            .filter(s -> s.getCourse().equalsIgnoreCase(course.trim())).collect(Collectors.toList());
    }
    public boolean updateStudent(int id, String name, String email, String course, int age) {
        validate(name, email, course, age);
        if (!repository.findById(id).isPresent()) return false;
        return repository.update(new Student(id, name.trim(), email.trim(), course.trim(), age));
    }
    public boolean deleteStudent(int id) { return repository.deleteById(id); }

    private void validate(String name, String email, String course, int age) {
        if (name == null || name.trim().length() < 2) throw new IllegalArgumentException("Name must have at least 2 characters.");
        if (email == null || !email.matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")) throw new IllegalArgumentException("Enter a valid email.");
        if (course == null || course.trim().isEmpty()) throw new IllegalArgumentException("Course is required.");
        if (age < 16 || age > 100) throw new IllegalArgumentException("Age must be between 16 and 100.");
    }
}
