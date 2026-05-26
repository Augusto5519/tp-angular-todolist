import { Injectable } from '@angular/core';
import { Tarea } from '../models/tarea.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  tareas: Tarea[] = [];

  constructor() { }

  agregarTarea(titulo: string) {
    const nuevaTarea: Tarea = {
      id: Date.now().toString(),
      titulo: titulo,
      completada: false,
      fechaCreacion: new Date()
    };
    this.tareas.unshift(nuevaTarea); 
  }

  eliminarTarea(id: string) {
    const index = this.tareas.findIndex(t => t.id === id);
    if (index !== -1) {
      this.tareas.splice(index, 1);
    }
  }

  marcarCompletada(id: string) {
    const tarea = this.tareas.find(t => t.id === id);
    if (tarea) {
      tarea.completada = !tarea.completada; 
    }
  }
}