import { Component, inject, computed, signal, effect, untracked, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinanceService } from '../../../../core/services/finance.service';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { SupabaseService } from '../../../../core/services/supabase.service';
import * as bootstrap from 'bootstrap';
import { TransactionFormComponent } from '../transaction-form/transaction-form.component';

type SortField = 'date' | 'amount' | 'description' | 'category';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, FormsModule, MatIconModule, CommonModule, TransactionFormComponent],
  templateUrl: './transaction-list.component.html',
  styleUrl: './transaction-list.component.css',
})


export class TransactionListComponent {
  @ViewChild('deleteModal') deleteModalElement!: ElementRef;
  
  private modalInstance: any;
  public financeService = inject(FinanceService);
  public Math = Math; // Expose Math for template use
  
  transactions = this.financeService.filteredTransactions;
  transactionIDToDelete = this.financeService.transactionIDToDelete;
  currentPage = signal(1);
  pageSize = signal(10);
  searchTerm = this.financeService.searchTerm;
  sortState = signal<{ field: SortField, direction: 'asc' | 'desc' }>({
    field: 'date',
    direction: 'desc'
  })
  
  constructor() {
    effect(() => {
      this.financeService.searchTerm();
      untracked(() => this.currentPage.set(1));
    });
  }



  openDeleteModal(id: string) {
    this.transactionIDToDelete.set(id);
    this.modalInstance = new bootstrap.Modal(this.deleteModalElement.nativeElement);
    this.modalInstance.show();
  }

  confirmDelete() {
    const id = this.transactionIDToDelete();
    if (id) {
      this.financeService.deleteTransaction(id);
      this.modalInstance.hide();
    }
  }


  pagedTransactions = computed(() => {
    const sourceData = this.transactions();
    if (!sourceData || sourceData.length === 0) {
      return [];
    }

    let data = [...sourceData];

    const { field, direction } = this.sortState();
    data.sort((a, b) => {
      const valA = a[field] ?? '';
      const valB = b[field] ?? '';

      if (valA < valB) return direction === 'asc' ? -1 : 1;
      if (valA > valB) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    const startIndex = (this.currentPage() - 1) * this.pageSize();
    const endIndex = startIndex + this.pageSize();

    return data.slice(startIndex, endIndex);
  });

  totalPages = computed(() => {
    const totalItems = this.transactions.length;
    return Math.ceil(totalItems / this.pageSize());
  })

  onSort(field: SortField) {
    this.sortState.update(current => ({
      field,
      direction: current.field === field && current.direction === 'asc' ? 'desc' : 'asc'
    }));
  }

  getSortIcon(field: SortField): string {
    const state = this.sortState();
    if (state.field !== field) return ''
    return state.direction === 'asc' ? 'arrow_drop_up' : 'arrow_drop_down';
  }

  updateSearch(term: string) {
    this.searchTerm.set(term);
    this.currentPage.set(1);
  };

}
