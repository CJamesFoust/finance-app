import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FinanceService } from '../../../../core/services/finance.service';
import { StringifyMonthPipe } from '../../../../shared/pipes/stringify-month-pipe';
import { MatIcon } from '@angular/material/icon';
import { SupabaseService } from '../../../../core/services/supabase.service';

@Component({
  selector: 'app-transaction-kpi',
  imports: [CurrencyPipe, StringifyMonthPipe, MatIcon, DatePipe],
  templateUrl: './transaction-kpi.component.html',
  styleUrl: './transaction-kpi.component.css',
})
export class TransactionKpiComponent {
  public financeService = inject(FinanceService);
  private supabase = inject(SupabaseService);
  userName = signal('User');
  lastSignedIn = signal('--');

  totalBalance = this.financeService.totalBalance;
  monthlyTotals = this.financeService.monthlyTotals;
  netMonthlyBalance = this.financeService.netMonthlyBalance;
  averageTransactionValue = this.financeService.averageTransactionValue;
  ytdSavings = this.financeService.ytdSavings;

  async ngOnInit() {
    const user = this.supabase.currentUser();

    if(user?.email) {
      this.userName.set(user.email.split('@')[0])
    }

    if(user?.last_sign_in_at) {
      this.lastSignedIn.set(user.last_sign_in_at)
    }
  }

  changeMonth(delta: number) {
    this.financeService.selectedDate.update(oldDate => {
      const newDate = new Date(oldDate);
      newDate.setMonth(newDate.getMonth() + delta);
      return newDate;
    })
  }

}
