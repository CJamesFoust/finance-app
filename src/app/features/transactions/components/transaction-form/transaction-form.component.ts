import { Component, inject, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormControl } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { FinanceService } from '../../../../core/services/finance.service';
import { SupabaseService } from '../../../../core/services/supabase.service';
import { Transaction } from '../../../../models/transaction.model';
import * as bootstrap from 'bootstrap';

@Component({
  selector: 'app-transaction-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatIconModule],
  templateUrl: './transaction-form.component.html',
  styleUrl: './transaction-form.component.css'
})
export class TransactionFormComponent {
  @ViewChild('addTransactionModal') addTransactionModal!: ElementRef;

  private modalInstance: any;
  private fb = inject(FormBuilder);
  private financeService = inject(FinanceService);
  private supabaseService = inject(SupabaseService);
  private keepSessionOpen = true;
  


  transactionForm = this.fb.group({
    description: ['', [Validators.required, Validators.minLength(3)]],
    amount: [null, [Validators.required, Validators.min(0.01)]],
    category: ['Food', Validators.required],
    type: ['Expense', Validators.required],
    date: [new Date().toISOString().split('T')[0], Validators.required],
    keepOpen: new FormControl(true)
  });

  async onAddTransaction() {
    if (this.transactionForm.invalid) return;

    const { keepOpen } = this.transactionForm.value;
    this.keepSessionOpen = !!keepOpen;


    const newEntry: Omit<Transaction, 'id' | 'created_at'> = {
      description: this.transactionForm.value.description ?? '',
      amount: this.transactionForm.value.amount ?? 0,
      category: this.transactionForm.value.category ?? 'Other',
      type: this.transactionForm.value.type as 'Income' | 'Expense',
      date: new Date().toISOString().split('T')[0],
      user_id: this.supabaseService.currentUser()?.id!
    };

    const success = await this.financeService.addTransaction(newEntry);

    if (success) {
      if (this.keepSessionOpen) {
        this.transactionForm.reset({
          amount: null,
          date: new Date().toISOString().split('T')[0],
          type: 'Expense',
          category: 'Food',
          keepOpen: true
        })
      } else {
        this.modalInstance.hide();
      }
    }
  }

  openAddTransactionModal() {
    this.transactionForm.reset({
      amount: null,
      date: new Date().toISOString().split('T')[0],
      type: 'Expense',
      category: 'Food',
      keepOpen: this.keepSessionOpen
    });
    this.modalInstance = new bootstrap.Modal(this.addTransactionModal.nativeElement);
    this.modalInstance.show();
  }
}