package com.training.student;

import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import com.training.student.config.AppConfig;
import com.training.student.model.Student;
import com.training.student.service.StudentService;

public class Main {
    public static void main(String[] args) {
        try (AnnotationConfigApplicationContext context =
                 new AnnotationConfigApplicationContext(AppConfig.class)) {
            StudentService service = context.getBean(StudentService.class);

            System.out.println("\\n--- ADD STUDENTS ---");
            service.registerStudent("Asha Reddy", "asha@example.com", "Java", 22);
            service.registerStudent("Rahul Sharma", "rahul@example.com", "Python", 24);
            service.registerStudent("Meera Das", "meera@example.com", "Angular", 21);

            System.out.println("\\n--- LIST STUDENTS ---");
            service.getAllStudents().forEach(System.out::println);

            System.out.println("\\n--- SEARCH BY COURSE: Python ---");
            service.searchByCourse("Python").forEach(System.out::println);

            System.out.println("\\n--- FIND ID 1 ---");
            System.out.println(service.findStudent(1).orElse(null));

            System.out.println("\\n--- UPDATE ID 2 ---");
            service.updateStudent(2, "Rahul Sharma", "rahul@example.com", "Spring Boot", 24);
            System.out.println(service.findStudent(2).orElse(null));

            System.out.println("\\n--- DELETE ID 3 ---");
            System.out.println("Deleted: " + service.deleteStudent(3));

            System.out.println("\\n--- FINAL LIST ---");
            service.getAllStudents().forEach(System.out::println);

            System.out.println("\\n--- INVALID INPUT TEST ---");
            try {
                service.registerStudent("A", "wrong-email", "Java", 12);
            } catch (IllegalArgumentException ex) {
                System.out.println("Validation handled: " + ex.getMessage());
            }
        }
    }
}
