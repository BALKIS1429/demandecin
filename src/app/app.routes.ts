import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ConditionsComponent } from './conditions/conditions.component';
import { StudentComponent } from './student/student.component';
import { ConfirmComponent } from './confirm/confirm.component';
import { PaymentComponent } from './payment/payment.component';
import { AuthGuard } from './auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'conditions', component: ConditionsComponent },
      { path: 'student', component: StudentComponent },
      { path: 'confirm', component: ConfirmComponent },
      { path: 'payment', component: PaymentComponent },
      { path: '', redirectTo: 'conditions', pathMatch: 'full' }
    ]
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];