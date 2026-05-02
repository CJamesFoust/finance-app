import { Component, computed, effect, inject } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { FinanceService } from '../../../../core/services/finance.service';

Chart.register(...registerables);

@Component({
  selector: 'app-spending-chart',
  imports: [],
  templateUrl: './spending-chart.component.html',
  styleUrl: './spending-chart.component.css',
})

export class SpendingChartComponent {
  private financeService = inject(FinanceService);
  chart: any;

  chartData = computed(() => {
    const selectedMonthFinances = this.financeService.selectedMonthFinances().expenses;
    const totals: { [key: string]: number } = {};
    
    selectedMonthFinances
    .forEach(t => {
      totals[t.category] = (totals[t.category] || 0) + Number(t.amount);
    });
    
    const sortedTransactions = Object.fromEntries(
      Object.entries(totals)
      .sort((a, b) => b[1] - a[1]))
      
    return {
      labels: Object.keys(sortedTransactions),
      datasets: Object.values(sortedTransactions)
    };
  });

  constructor() {
    effect(() => {
      const data = this.chartData();
      this.updateChart(data.labels, data.datasets);
    })
  }

  updateChart(labels: string[], data: number[]) {
    // 1. Check if the chart instance and the datasets array actually exist
    if (this.chart && this.chart.data.datasets && this.chart.data.datasets.length > 0) {
      this.chart.data.labels = labels;
      this.chart.data.datasets[0].data = data;
      this.chart.update();
    } else {
      // 2. If it doesn't exist yet, try to create it
      // But ONLY if we actually have data and a canvas element
      const canvas = document.getElementById('spendingChart');
      if (canvas && labels.length > 0) {
        this.createChart(labels, data);
      }
    }
  }

  createChart(labels: string[], data: number[]) {
    const ctx = document.getElementById('spendingChart') as HTMLCanvasElement;
    if (!ctx) return;

    this.chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'],
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        plugins: {
          // legend: { position: 'bottom' }
        }
      }
    });
  }
};
