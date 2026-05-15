import {
  ChangeDetectionStrategy,
  Component,
  inject
} from '@angular/core';

import { TaskStore } from '../../store/task.store';
import { TaskComponent } from '../task/task';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskComponent],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskListComponent {
  store = inject(TaskStore);//reemplaza el constructor 
}
