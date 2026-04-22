import { Component, inject, signal } from '@angular/core';
import { ExpenseApi } from '../services/expense-api';
import { Expense } from '../models/expense';
import { ExpenseCard } from '../expense-card/expense-card';
import { catchError } from 'rxjs';
import { PageTitle } from '../../../shared/components/page-title/page-title';

@Component({
  selector: 'app-expense-list',
  imports: [ExpenseCard, PageTitle],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css',
})
export class ExpenseList {
  expenseApi = inject(ExpenseApi);
  expenses = signal<Expense[]>([]);
  
  ngOnInit(): void {
    this.expenseApi.getExpenses()
    .subscribe((expenses) => this.expenses.set(expenses));
  }
}
