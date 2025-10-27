import { Injectable } from '@angular/core';

export interface Todo {
  title: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  todos: Todo[] = [];

  getTodos() {
    return this.todos;
  }

  addTodo(title: string) {
    this.todos.push({ title, completed: false });
  }

  toggleCompleted(index: number) {
    this.todos[index].completed = !this.todos[index].completed;
  }
}
