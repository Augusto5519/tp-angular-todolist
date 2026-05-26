import { Component, inject } from '@angular/core';
import { TodoService } from '../../services/todo';
import { DatePipe, NgClass } from '@angular/common'; 

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [DatePipe, NgClass],
  templateUrl: './todo-list.html', 
  styleUrl: './todo-list.css'
})
export class TodoListComponent {
  todoService = inject(TodoService);
}