import {
    TestBed
} from '@angular/core/testing';

import {
    of
} from 'rxjs';

import { TaskStore }
    from './task.store';

import { TaskService }
    from '../../../core/services/task.service';

describe('TaskStore', () => {

    let store: TaskStore;

    const mockTasks = [

        {
            id: '1',
            title: 'Task 1',
            description: 'Description 1',
            dueDate: '2025-01-01',
            completed: false,
            stateHistory: [
                {
                    state: 'active',
                    date: '2025-01-01'
                }
            ],
            notes: ['Note 1']
        },

        {
            id: '2',
            title: 'Task 2',
            description: 'Description 2',
            dueDate: '2025-01-02',
            completed: false,
            stateHistory: [
                {
                    state: 'active',
                    date: '2025-01-02'
                }
            ],
            notes: ['Note 2']
        }

    ];

    beforeEach(() => {

        TestBed.configureTestingModule({

            providers: [

                TaskStore,

                {
                    provide: TaskService,

                    useValue: {

                        getTasks: () => of(mockTasks)

                    }

                }

            ]

        });

        store = TestBed.inject(TaskStore);

    });

    it('should create store', () => {

        expect(store).toBeTruthy();

    });

    it('should load tasks into signal', () => {

        expect(
            store.tasks().length
        ).toBe(2);

    });

    it('should compute paginated tasks', () => {

        expect(
            store.paginatedTasks().length
        ).toBe(2);

    });

    it('should update current page signal', () => {

        store.currentPage.set(2);

        expect(
            store.currentPage()
        ).toBe(2);

    });

    it('should calculate total pages', () => {

        expect(
            store.totalPages()
        ).toBe(1);

    });

});