import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { SupabaseService } from '../services/supabase.service';

export const authGuard: CanActivateFn = async (route, state) => {
  const supabase = inject(SupabaseService);
  const router = inject(Router);

  const { data: { session } } = await supabase.client.auth.getSession();

  if (session) {
    if (state.url === "/login" || state.url === "/register") {
      router.navigate(['/transactions']);
      return false;
    }

    return true;
  } else {
    if (state.url === '/transactions') {
      router.navigate(['/login']);
      return false;
    }
    return true;
  }
};
