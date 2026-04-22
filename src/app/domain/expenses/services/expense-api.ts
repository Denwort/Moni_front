import { inject, Injectable } from '@angular/core';
import { Expense } from '../models/expense';
import { catchError, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ExpenseApi {

  private apiUrl = `${environment.apiUrl}/expenses`;
  http = inject(HttpClient);

  // GET /expenses
  getExpenses(): Observable<Expense[]> {
    return this.http.get<Expense[]>(this.apiUrl).pipe(
      catchError(error => {
        console.error('Error fetching expenses:', error);
        throw error; 
      })
    );
  }

  // GET /expenses/1
  getExpense(id: number): Observable<Expense> {
    return this.http.get<Expense>(`${this.apiUrl}/${id}`);
  }

  // POST /expenses
  createExpense(expense: Expense): Observable<Expense> {
    return this.http.post<Expense>(this.apiUrl, expense);
  }
}
