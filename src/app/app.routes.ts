import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadChildren: () =>
            import('./features/tasks/task.routes')
                .then(m => m.TASK_ROUTES)
    }
];
