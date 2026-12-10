import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
import { MatSelectModule } from '@angular/material/select';
import { TaskItem } from '../../models/task.model';
import { AuthService } from '../../services/auth.service';
import { TaskService } from '../../services/task.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [FormsModule, MatInputModule, MatButtonModule, MatCardModule, MatSelectModule, DatePipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class TasksComponent implements OnInit {
  tasks: TaskItem[] = [];

  title: string = '';
  description: string = '';
  priority: string = '';

  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(
    private router: Router,
    private taskService: TaskService,
    private authService: AuthService,
  ) {}

  ngOnInit() {
    this.loadTask();
  }

  loadTask() {
    this.taskService.getMyTask().subscribe({
      next: (data) => {
        this.tasks = data;
      },
      error: () => {
        this.errorMessage = 'No se puedieron cargar las tareas.';
      },
    });
  }

  onCreate(): void {
    if (!this.title.trim()) {
      this.errorMessage = 'El titulo no puede estar vacio';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.taskService
      .create({
        title: this.title,
        description: this.description,
        priority: this.priority,
      })
      .subscribe({
        next: (newTask) => {
          this.tasks = [...this.tasks, newTask];
          this.title = '';
          this.description = '';
          this.priority = '';
        },
        error: () => {
          this.errorMessage = 'No se pudoo crear la tarea.';
          this.isLoading = false;
        },
      });
  }
  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

