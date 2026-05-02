import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { SupabaseService } from '../../../core/services/supabase.service';

@Component({
  selector: 'app-sign-out-button',
  standalone: true,
  imports: [],
  templateUrl: './sign-out-button.html',
  styleUrl: './sign-out-button.css',
})
export class SignOutButton {
  private supabase = inject(SupabaseService);
  private router = inject(Router);

  async onSignOut() {
    await this.supabase.signOut();
    this.router.navigate(["/login"]);
  }
}
