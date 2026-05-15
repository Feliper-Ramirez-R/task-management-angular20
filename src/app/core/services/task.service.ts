import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Task } from '../models/task.model';
import { State } from '../models/state.model';

import { CreateTask }
    from '../../core/models/create-task.model';
import { environment } from '../../../environments/environments';

@Injectable({
    providedIn: 'root'
})
export class TaskService {

    private http = inject(HttpClient);

    // private api = 'http://localhost:3000';

    getTasks() {
        return this.http.get<Task[]>(
            `${environment.apiUrl}/tasks`
        );
    }

    getStates() {
        return this.http.get<State[]>(
            `${environment.apiUrl}/states`
        );
    }

    createTask(task: CreateTask) {

        const payload = {

            ...task,

            stateHistory: [
                {
                    state: task.state,
                    date: new Date()
                        .toISOString()
                }
            ]

        };

        return this.http.post(

            `${environment.apiUrl}/tasks`,

            payload

        );

    }
}