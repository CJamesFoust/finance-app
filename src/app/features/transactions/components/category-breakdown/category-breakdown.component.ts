import { Component, computed, effect, inject, OnInit } from '@angular/core';
import { FinanceService } from '../../../../core/services/finance.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-category-breakdown',
  imports: [CurrencyPipe],
  templateUrl: './category-breakdown.component.html',
  styleUrl: './category-breakdown.component.css',
})
export class CategoryBreakdownComponent {
  public financeService = inject(FinanceService);
  public categoryExpenseTotals = this.financeService.categoryExpenseTotals;
  public monthlyTotals = this.financeService.monthlyTotals

  constructor() {
  }

  sortedCategories = computed(() => {
    const totals = this.categoryExpenseTotals();

    return Array.from(totals.entries())
    .map(([name, amount]) => ({ name, amount }))
    .sort((a, b) => b.amount - a.amount);
  })

  calculatePercentage(amount: number): number {
    const total = Math.abs(this.monthlyTotals().expense);

    if ( total === 0 ) return 0;

    const percentage = (amount / total) * 100;

    return Math.round(percentage);
  }
}
