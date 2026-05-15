export interface TaskStateHistory {
    state: string;
    date: string;
}

export interface Task {
    id: string;
    title: string;
    description: string;
    dueDate: string;
    completed: boolean;
    stateHistory: TaskStateHistory[];
    notes: string[];
}