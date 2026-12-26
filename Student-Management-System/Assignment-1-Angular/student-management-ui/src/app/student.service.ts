import { Injectable } from '@angular/core';
import { Student } from './student.model';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private students: Student[] = [];
  private nextId = 1;

  getAll(): Student[] {
    return [...this.students];
  }

  add(student: Omit<Student, 'id'>): Student {
    const saved: Student = { id: this.nextId++, ...student };
    this.students.push(saved);
    return saved;
  }

  update(student: Student): boolean {
    const index = this.students.findIndex(item => item.id === student.id);
    if (index === -1) return false;
    this.students[index] = { ...student };
    return true;
  }

  delete(id: number): boolean {
    const index = this.students.findIndex(item => item.id === id);
    if (index === -1) return false;
    this.students.splice(index, 1);
    return true;
  }

  search(term: string): Student[] {
    const value = term.trim().toLowerCase();
    if (!value) return this.getAll();
    return this.students.filter(student =>
      student.fullName.toLowerCase().includes(value) ||
      student.email.toLowerCase().includes(value) ||
      student.course.toLowerCase().includes(value)
    );
  }
}
