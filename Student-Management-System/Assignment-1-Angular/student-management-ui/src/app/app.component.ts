import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Student } from './student.model';
import { StudentService } from './student.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  students: Student[] = [];
  filteredStudents: Student[] = [];
  searchTerm = '';
  editingId: number | null = null;
  message = '';
  error = '';
  form = { fullName: '', email: '', course: '', age: null as number | null };

  constructor(private studentService: StudentService) {
    this.refresh();
  }

  refresh(): void {
    this.students = this.studentService.getAll();
    this.applySearch();
  }

  applySearch(): void {
    this.filteredStudents = this.studentService.search(this.searchTerm);
  }

  submit(): void {
    this.message = '';
    this.error = '';
    const fullName = this.form.fullName.trim();
    const email = this.form.email.trim();
    const course = this.form.course.trim();
    const age = Number(this.form.age);

    if (fullName.length < 2) { this.error = 'Full name must contain at least 2 characters.'; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { this.error = 'Enter a valid email address.'; return; }
    if (!course) { this.error = 'Course is required.'; return; }
    if (!Number.isInteger(age) || age < 16 || age > 100) { this.error = 'Age must be a whole number between 16 and 100.'; return; }

    if (this.editingId === null) {
      this.studentService.add({ fullName, email, course, age });
      this.message = 'Student added successfully.';
    } else {
      this.studentService.update({ id: this.editingId, fullName, email, course, age });
      this.message = 'Student updated successfully.';
    }
    this.resetForm();
    this.refresh();
  }

  edit(student: Student): void {
    this.editingId = student.id;
    this.form = { fullName: student.fullName, email: student.email, course: student.course, age: student.age };
    this.message = '';
    this.error = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  remove(student: Student): void {
    if (!confirm(`Delete ${student.fullName}?`)) return;
    this.studentService.delete(student.id);
    this.message = 'Student deleted successfully.';
    this.refresh();
    if (this.editingId === student.id) this.resetForm();
  }

  resetForm(): void {
    this.editingId = null;
    this.form = { fullName: '', email: '', course: '', age: null };
  }
}
