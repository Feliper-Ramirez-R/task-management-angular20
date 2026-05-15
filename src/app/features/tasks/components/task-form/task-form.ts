import {
  ChangeDetectionStrategy,
  Component,
  inject
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { TaskStore }
  from '../../store/task.store';


@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskFormComponent {

  store = inject(TaskStore);

  private fb = inject(FormBuilder);

  form = this.fb.group({

    title: [
      '',
      Validators.required
    ],

    description: [
      '',
      Validators.required
    ],

    dueDate: [
      '',
      Validators.required
    ],

    state: [
      'new',
      Validators.required
    ],

    notes: this.fb.array([
      this.fb.control(
        '',
        Validators.required
      )
    ])

  });

  get notes() {

    return this.form.controls.notes;

  }

  isInvalid(controlName: string) {

    const control =
      this.form.get(controlName);

    return !!(
      control &&
      control.invalid &&
      control.touched
    );

  }


  addNote() {

    this.notes.push(
      this.fb.control(
        '',
        Validators.required
      )
    );

  }

  removeNote(index: number) {

    if (this.notes.length > 1) {
      this.notes.removeAt(index);
    }

  }

  submit() {

    if (this.form.invalid) {

      this.form.markAllAsTouched();

      alert(
        'Please complete all required fields'
      );

      return;
    }

    console.log(this.form.value);


    this.store.createTask(
      this.form.getRawValue()
    );

    this.form.reset();

    this.notes.clear();

    this.addNote();

  }


}
