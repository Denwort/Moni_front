import { Component, inject, signal } from '@angular/core';
import { Expense } from '../models/expense';
import { form, FormField, required } from '@angular/forms/signals';
import { ExpenseApi } from '../services/expense-api';
import { InputStyle } from '../../../shared/directives/input-style';
import { PageTitle } from "../../../shared/components/page-title/page-title";

@Component({
  selector: 'app-expense-creation',
  imports: [FormField, PageTitle, InputStyle, PageTitle],
  templateUrl: './expense-creation.html',
  styleUrl: './expense-creation.css',
})
export class ExpenseCreation {

  newExpense = signal<Expense>({
    category: '',
    amount: 0,
    date: new Date(),
  });
  
  newExpenseForm = form(this.newExpense, (schemaPath) => {
     required(schemaPath.category, {message: 'Category is required'});
     required(schemaPath.amount, {message: 'Amount is required'});
     required(schemaPath.date, {message: 'Date is required'});
  });

  expenseApi = inject(ExpenseApi);

  successMessage = signal<string | null>(null);

  onSubmit(event: Event) {
    event.preventDefault();
    const newExpense = this.newExpense();
    this.expenseApi.createExpense(newExpense).subscribe({
      next: (expense) => {
        this.successMessage.set('Expense created successfully ✅');
        console.log('Expense added successfully:', expense);
        this.newExpense.set({
          category: '',
          amount: 0,
          date: new Date(),
        });
        setTimeout(() => this.successMessage.set(null), 3000);
      },
      error: (error) => {
        console.error('Error adding expense:', error);
      }
    });
  }
}
