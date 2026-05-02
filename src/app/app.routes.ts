import { Routes } from '@angular/router';
import { ReportsComponent } from './features/reports/reports.component';
import { TransactionsPageComponent } from './features/transactions/transactions-page/transactions-page.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    {
        path: 'login', component: LoginComponent, canActivate: [authGuard]
    },
    {
        path: 'register', component: RegisterComponent, canActivate: [authGuard]
    },
    {
        path: 'transactions', component: TransactionsPageComponent, canActivate: [authGuard]
    },
    {
        path: 'reports', component: ReportsComponent, canActivate: [authGuard]
    },
    {
        path: '', redirectTo: '/login', pathMatch: 'full'
    },
    {
        path: '**', redirectTo: '/login'
    }
];
