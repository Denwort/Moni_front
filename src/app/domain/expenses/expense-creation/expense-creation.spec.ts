import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpenseCreation } from './expense-creation';

describe('ExpenseCreation', () => {
  let component: ExpenseCreation;
  let fixture: ComponentFixture<ExpenseCreation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseCreation],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseCreation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
