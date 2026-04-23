import { Routes } from '@angular/router';
import { Order } from './components/order/order';

import { PaymentComponent } from './components/payment-component/payment-component';
import { LoginComponent } from './components/login-component/login-component';
import { RegisterComponent } from './components/register-component/register-component';

export const routes: Routes = [
 
  { path: 'orders', component: Order },
  { path: 'payments', component: PaymentComponent },

   { path: '', redirectTo: 'login', pathMatch: 'full' }, 
  { path: 'login', component: LoginComponent },
 
{ path: 'register', component: RegisterComponent }
  
];