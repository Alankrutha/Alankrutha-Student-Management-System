import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Student } from './student.model';
import { StudentService } from './student.service';

@Component({
  selector: 'app-root', standalone: true, imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html', styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  students: Student[] = [];
  filteredStudents: Student[] = [];
  searchTerm = '';
  editingId: number | null = null;
  message = '';
  error = '';
  loading = false;
  form = { fullName: '', email: '', course: '', age: null as number | null };

  constructor(private studentService: StudentService) {}
  ngOnInit(): void { this.loadStudents(); }

  loadStudents(): void {
    this.loading = true;
    this.studentService.getAll().subscribe({
      next: data => { this.students = data; this.applySearch(); this.loading = false; },
      error: err => { this.showError(err); this.loading = false; }
    });
  }
  applySearch(): void {
    const value = this.searchTerm.trim().toLowerCase();
    this.filteredStudents = this.students.filter(s => !value ||
      s.fullName.toLowerCase().includes(value) ||
      s.email.toLowerCase().includes(value) ||
      s.course.toLowerCase().includes(value));
  }
  submit(): void {
    this.error = ''; this.message = '';
    const fullName = this.form.fullName.trim();
    const email = this.form.email.trim();
    const course = this.form.course.trim();
    const age = Number(this.form.age);
    if (fullName.length < 2) { this.error = 'Name must contain at least 2 characters.'; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { this.error = 'Enter a valid email.'; return; }
    if (!course) { this.error = 'Course is required.'; return; }
    if (!Number.isInteger(age) || age < 16 || age > 100) { this.error = 'Age must be between 16 and 100.'; return; }
    const payload = { fullName, email, course, age };
    const request = this.editingId === null
      ? this.studentService.add(payload)
      : this.studentService.update({ id: this.editingId, ...payload });
    request.subscribe({
      next: () => { this.message = this.editingId === null ? 'Student added successfully.' : 'Student updated successfully.'; this.resetForm(); this.loadStudents(); },
      error: err => this.showError(err)
    });
  }
  edit(student: Student): void {
    this.editingId = student.id;
    this.form = { fullName: student.fullName, email: student.email, course: student.course, age: student.age };
    this.error = ''; this.message = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  remove(student: Student): void {
    if (!confirm(`Delete ${student.fullName}?`)) return;
    this.studentService.delete(student.id).subscribe({
      next: () => { this.message = 'Student deleted successfully.'; this.loadStudents(); if (this.editingId === student.id) this.resetForm(); },
      error: err => this.showError(err)
    });
  }
  resetForm(): void { this.editingId = null; this.form = { fullName: '', email: '', course: '', age: null }; }
  private showError(err: HttpErrorResponse): void {
    this.error = err.error?.error || (typeof err.error === 'object' ? Object.values(err.error).join(' ') : '') || 'Something went wrong. Check that the backend and database are running.';
  }
}
