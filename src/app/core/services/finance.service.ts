import { Injectable, signal, inject, computed } from '@angular/core';
import { Transaction } from '../../models/transaction.model';
import { SupabaseService } from './supabase.service';

@Injectable({
  providedIn: 'root',
})

export class FinanceService {
  transactions = signal<Transaction[]>([]);
  private supabase = inject(SupabaseService);

  constructor() {
    this.loadTransactions();
  }

  async loadTransactions() {
    try {
      const data = await this.supabase.getTransactions();
      this.transactions.set(data);
    } catch (error) {
      console.error('Error loading transactions:', error);
    }
  }

  // This only exists so it's clear that we're 'refreshing' the transactions (I.E. after adding or deleting a transaction)
  async refreshTransactions() {
    await this.loadTransactions();
  }

  async addTransaction(transaction: Omit<Transaction, 'id' | 'created_at'>) {
    try {
      await this.supabase.addTransaction(transaction);
      this.refreshTransactions();
      return true;
    } catch (err) {
      console.error('Error saving to Supabase :', err)
      return false;
    }
  }

  async deleteTransaction(id: string) {
    await this.supabase.deleteTransaction(id);
    this.refreshTransactions();
  }

  expenseTransactions = computed(() => {
    return this.transactions().filter(t => t.type === 'Expense')
  })

  incomeTransactions = computed(() => {
    return this.transactions().filter(t => t.type === 'Income')
  })

  ytdSavings = computed(() => {
    const transactions = this.transactions();
    const currentYear = new Date().getFullYear().toString();

    return transactions
      .filter(t => t.date.slice(0, 4) === currentYear)
      .reduce((acc, t) => {
        return t.type === 'Income' ? acc + t.amount : acc - t.amount;
      }, 0);
  })

  averageTransactionValue = computed(() => {
    const expenses = this.expenseTransactions();

    if (expenses.length === 0) return;

    const total = expenses.reduce((acc, t) => acc + Math.abs(t.amount), 0);
    return total / expenses.length;
  })

  searchTerm = signal('');
  monthlyBudget = signal<number>(0);
  selectedDate = signal(new Date());
  transactionIDToDelete = signal<string | null>(null);

  private isDataReady(): boolean {
    const data = this.transactions();
    return !!(data && data.length > 0);
  }

  selectedMonthFinances = computed(() => {
    if (!this.isDataReady()) return { income: [], expenses: [] };

    const activeDate = this.selectedDate();

    const finances = this.transactions().filter((t) => {
      const d = new Date(t.date.toString().replace(/-/g, '/'));
      return d.getMonth() === activeDate.getMonth() &&
        d.getFullYear() === activeDate.getFullYear();
    });


    const categorized = finances.reduce((obj, t) => {
      if (t.type === 'Income') {
        obj.income.push(t);
      } else if (t.type === 'Expense') {
        obj.expenses.push(t);
      }

      return obj;
    }, { income: [] as Transaction[], expenses: [] as Transaction[] })

    return categorized;
  })

  selectedMonthIncome = computed(() => {
    const result = this.selectedMonthFinances();
    return result.income;
  })

  selectedMonthExpenses = computed(() => {
    const result = this.selectedMonthFinances();
    return result.expenses;
  })

  categoryExpenseTotals = computed(() => {
    const transactions = this.selectedMonthExpenses();

    return transactions.reduce((acc, t) => {
      let total = acc.get(t.category) || 0;
      total += Number(t.amount);
      return acc.set(t.category, total);
    }, new Map())
  })

  monthlyTotals = computed(() => {

    const e = this.selectedMonthExpenses().reduce((acc, t) => {
      return acc += Number(t.amount)
    }, 0);

    const i = this.selectedMonthIncome().reduce((acc, t) => {
      return acc += Number(t.amount)
    }, 0)

    return { income: i, expense: e }
  })

  netMonthlyBalance = computed(() => {
    const totals = this.monthlyTotals();
    return totals.income - totals.expense;
  })

  filteredTransactions = computed(() => {
    console.log('entered filter function')
    const term = (this.searchTerm() || '').toLowerCase();
    const all = this.transactions() || [];

    if (!term) return all;

    return all.filter(t =>
      t.description?.toLowerCase().includes(term) ||
      t.category?.toLowerCase().includes(term)
    );
  });

  totalBalance = computed(() => {
    return this.transactions().reduce((acc, t) => {
      const amount = Number(t.amount);
      return t.type === 'Income' ? acc + amount : acc - amount;
    }, 0);
  });


  // deleteTransaction(id: string) {
  //   this.http.delete(`${this.apiUrl}/${id}`).subscribe({
  //     next: () => {
  //       this.transactionsSignal.update(all => all.filter(t => t.id !== id));
  //     }
  //   });
  // }
}
