
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  signal
} from '@angular/core';

import { Task } from '../../../../core/models/task.model';


@Component({
  selector: 'app-task',
  standalone: true,
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.scss',
})
export class TaskComponent {

  task = input.required<Task>();

  expanded = signal(false);

  //devulve el valor del ultimo estado 
  currentState = computed(() => {

    const history = this.task().stateHistory;

    return history.at(-1)?.state;

  });

  toggleNotes() {
    this.expanded.update(v => !v);
  }

}
