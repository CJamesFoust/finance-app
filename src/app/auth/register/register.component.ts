import { Component, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SupabaseService } from '../../core/services/supabase.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private supabase = inject(SupabaseService);
  private router = inject(Router);

  registerForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required]]
  });

  async onSubmit() {
    if (this.registerForm.invalid) {
      console.log('Form is invalid', this.registerForm.value)
    }

    if (this.registerForm.value.password !== this.registerForm.value.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (this.registerForm.valid) {
      const { email, password } = this.registerForm.value;
      const { data, error } = await this.supabase.signUp(email!, password!);

      if (error) {
        alert(error.message);
      } else {
        alert('Check your email for the confirmation link!');
        this.router.navigate(['/login']);
      }
    }
  }
}
