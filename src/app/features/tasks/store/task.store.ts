import {
    computed,
    inject,
    Injectable,
    signal
} from '@angular/core';

import { toSignal }
    from '@angular/core/rxjs-interop';

import { Task }
    from '../../../core/models/task.model';

import { TaskService }
    from '../../../core/services/task.service';

@Injectable({
    providedIn: 'root'
})
export class TaskStore {

    private service = inject(TaskService);

    currentPage = signal(1);

    pageSize = 5;


    tasks = signal<Task[]>([]);

    // states sí pueden quedarse con toSignal
    // porque solo se consumen
    states = toSignal(

        this.service.getStates(),

        {
            initialValue: []
        }

    );

    constructor() {

        this.loadTasks();

    }

    loadTasks() {

        this.service.getTasks()
            .subscribe(tasks => {
                console.log(tasks);

                this.tasks.set(tasks);

            });

    }

    createTask(task: any) {

        this.service.createTask(task)
            .subscribe(() => {

                this.loadTasks();

            });

    }

    paginatedTasks = computed(() => {

        const start =
            (this.currentPage() - 1)
            * this.pageSize;

        return this.tasks().slice(
            start,
            start + this.pageSize
        );

    });

    totalPages = computed(() =>

        Math.ceil(
            this.tasks().length
            / this.pageSize
        )

    );

    nextPage() {

        if (
            this.currentPage()
            < this.totalPages()
        ) {

            this.currentPage.update(
                p => p + 1
            );

        }

    }

    prevPage() {

        if (this.currentPage() > 1) {

            this.currentPage.update(
                p => p - 1
            );

        }

    }

}