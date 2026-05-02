import { Component, inject, computed } from '@angular/core';
import { FinanceService } from '../../core/services/finance.service';
import { CurrencyPipe } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, ChartConfiguration, ChartData, ChartType, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-reports',
  imports: [CurrencyPipe, BaseChartDirective],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css',
})

export class ReportsComponent {
  private financeService = inject(FinanceService);

  transactions = this.financeService.transactions;
  totalBalance = this.financeService.totalBalance;

  public pieChartData = computed<ChartData<'pie'>>(() => {
    const dataMap = new Map<string, number>();
    
    this.transactions().forEach(t => {
      if (t.type === 'Expense') {
        const current = dataMap.get(t.category) || 0;
        dataMap.set(t.category, current + t.amount);
      }
    });

    return {
      labels: Array.from(dataMap.keys()),
      datasets: [{
        data: Array.from(dataMap.values()),
        backgroundColor: ['#ff6384', '#36a2eb', '#ffce56', '#4bc0c0', '#9966ff']
      }]
    };
  });

  public pieChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
    }
  };
}