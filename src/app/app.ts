import { TodoStatsComponent } from './components/todo-stats/todo-stats';
import { Component } from '@angular/core';
import { TodoFormComponent } from './components/todo-form/todo-form';
import { TodoListComponent } from './components/todo-list/todo-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TodoFormComponent, TodoListComponent, TodoStatsComponent], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'todo-list-app';
}