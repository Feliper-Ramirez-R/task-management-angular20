import { Routes } from '@angular/router';

export const TASK_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./pages/tasks-page/tasks-page')
                .then(c => c.TasksPageComponent)
    }
];