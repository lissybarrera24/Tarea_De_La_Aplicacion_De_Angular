import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {

  @Output() taskCreated = new EventEmitter<string>();
  taskName = '';

  addTask() {
    if (this.taskName.trim()) {
      this.taskCreated.emit(this.taskName);
      this.taskName = '';
    }
  }
}