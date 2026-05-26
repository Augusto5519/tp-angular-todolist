import { Component, inject } from '@angular/core';
import { TodoService } from '../../services/todo';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.css'
})
export class TodoFormComponent {
  todoService = inject(TodoService);
  
  nuevaTareaTitulo: string = '';

  agregar() {
    if (this.nuevaTareaTitulo.trim() !== '') {
      this.todoService.agregarTarea(this.nuevaTareaTitulo);
      this.nuevaTareaTitulo = ''; 
    }
  }
}