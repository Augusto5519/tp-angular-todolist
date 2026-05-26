import { Component, inject } from '@angular/core';
import { TodoService } from '../../services/todo';

@Component({
  selector: 'app-todo-stats',
  standalone: true,
  imports: [],
  templateUrl: './todo-stats.html', 
  styleUrl: './todo-stats.css'
})
export class TodoStatsComponent {
  todoService = inject(TodoService);

  get total(): number {
    return this.todoService.tareas.length;
  }

  get completadas(): number {
    return this.todoService.tareas.filter(t => t.completada).length;
  }

  get pendientes(): number {
    return this.total - this.completadas;
  }
}