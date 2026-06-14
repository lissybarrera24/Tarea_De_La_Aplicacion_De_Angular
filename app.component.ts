import { Component } from '@angular/core';

export interface Task {
  name: string;
  done: boolean;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  tasks: Task[] = [];

  addTask(name: string) {
    this.tasks.push({ name, done: false });
  }

  toggleTask(index: number) {
    this.tasks[index].done = !this.tasks[index].done;
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }
}