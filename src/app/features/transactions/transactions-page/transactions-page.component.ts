import { Component, inject  } from '@angular/core';
import { SpendingChartComponent } from '../components/spending-chart/spending-chart.component';
import { TransactionListComponent } from '../components/transaction-list/transaction-list.component';
import { TransactionKpiComponent } from '../components/transaction-kpi/transaction-kpi.component';
import { FinanceService } from '../../../core/services/finance.service';
import { CategoryBreakdownComponent } from '../components/category-breakdown/category-breakdown.component';

@Component({
  selector: 'app-transactions-page',
  imports: [TransactionKpiComponent, SpendingChartComponent, TransactionListComponent, CategoryBreakdownComponent],
  templateUrl: './transactions-page.component.html',
  styleUrl: './transactions-page.component.css',
})

export class TransactionsPageComponent {
private financeService = inject(FinanceService);
}
