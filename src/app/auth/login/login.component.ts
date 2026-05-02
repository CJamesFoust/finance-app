import { Component, inject, OnInit, OnDestroy, Renderer2 } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SupabaseService } from '../../core/services/supabase.service';
import { CookieHelper } from '../../shared/utils/cookie.helper';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit, OnDestroy {
  private fb = inject(FormBuilder);
  private supabase = inject(SupabaseService);
  private router = inject(Router);

  constructor(private renderer: Renderer2) {}

  ngOnInit(): void {
    this.renderer.removeClass(document.getElementById("banner"), 'banner');
    this.renderer.addClass(document.body, 'login-screen');
    const savedUser = CookieHelper.get('remembered_user');
    if (savedUser) {
      this.loginForm.patchValue({email: savedUser, rememberMe: true});
    }
  }

  ngOnDestroy(): void {
    this.renderer.addClass(document.getElementById("banner"), 'banner')
    this.renderer.removeClass(document.body, 'login-screen');
  }

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    rememberMe: [false]
  });

  async onLogin() {
    const { email, password, rememberMe } = this.loginForm.value;
    const { data, error } = await this.supabase.signIn(email!, password!);

    if (error) {
      alert(error.message)
    } else {
      if (rememberMe) {
        CookieHelper.set('remembered_user', this.loginForm.value.email!, 30);
      } else {
        CookieHelper.delete('remembered_user');
      }
      this.router.navigate(["/transactions"]);
    }
  }
}
