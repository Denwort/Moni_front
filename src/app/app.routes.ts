import { Routes } from '@angular/router';
import { ExpenseList } from './domain/expenses/expense-list/expense-list';
import { ExpenseCreation } from './domain/expenses/expense-creation/expense-creation';

export const routes: Routes = [
    {
        path: '',
        component: ExpenseList
    },
    {
        path: 'new',
        component: ExpenseCreation
    }
];
