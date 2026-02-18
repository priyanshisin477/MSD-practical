import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
@Component({
 selector: 'app-root',
 standalone: true,
 imports: [CommonModule, FormsModule],
 templateUrl: './app.component.html'})
export class AppComponent implements OnInit {
 students: any[] = [];
 student = { name: '', roll: '', class: '' };
 saving = false;
 constructor(
 private http: HttpClient,
 private cdr: ChangeDetectorRef
 ) {}
 ngOnInit(): void {
 this.http.get<any[]>('http://localhost:3000/all')
 .subscribe(res => {
 this.students = res;
 this.cdr.detectChanges(); // FORCE UI UPDATE
 });
  }
 add(): void {
 this.saving = true;
 this.http.post('http://localhost:3000/add', this.student)
 .subscribe(() => {
 this.students.push({ ...this.student });
 this.student = { name: '', roll: '', class: '' };
 this.saving = false;
 this.cdr.detectChanges(); // FORCE UI UPDATE
 });
 }
}