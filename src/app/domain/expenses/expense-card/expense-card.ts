import { Component, input, Input } from '@angular/core';
import { Expense } from '../models/expense';
import { DatePipe } from '@angular/common';
import { CurrencyPipe } from '../../../shared/pipes/currency-pipe';

@Component({
  selector: 'app-expense-card',
  imports: [DatePipe, CurrencyPipe],
  templateUrl: './expense-card.html',
  styleUrl: './expense-card.css',
})
export class ExpenseCard {
  expense = input.required<Expense>();
}
