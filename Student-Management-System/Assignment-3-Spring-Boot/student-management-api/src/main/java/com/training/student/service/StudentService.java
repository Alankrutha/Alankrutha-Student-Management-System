package com.training.student.service;

import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.training.student.entity.Student;
import com.training.student.exception.StudentNotFoundException;
import com.training.student.repository.StudentRepository;

@Service
@Transactional
public class StudentService {
    private final StudentRepository repository;
    public StudentService(StudentRepository repository) { this.repository = repository; }

    public Student create(Student student) {
        if (repository.existsByEmail(student.getEmail())) {
            throw new IllegalArgumentException("A student with this email already exists.");
        }
        return repository.save(student);
    }
    @Transactional(readOnly = true)
    public List<Student> getAll() { return repository.findAll(); }
    @Transactional(readOnly = true)
    public Student getById(Long id) {
        return repository.findById(id).orElseThrow(() -> new StudentNotFoundException(id));
    }
    public Student update(Long id, Student input) {
        Student existing = getById(id);
        if (!existing.getEmail().equalsIgnoreCase(input.getEmail()) && repository.existsByEmail(input.getEmail())) {
            throw new IllegalArgumentException("A student with this email already exists.");
        }
        existing.setFullName(input.getFullName());
        existing.setEmail(input.getEmail());
        existing.setCourse(input.getCourse());
        existing.setAge(input.getAge());
        return repository.save(existing);
    }
    public void delete(Long id) {
        Student existing = getById(id);
        repository.delete(existing);
    }
}
