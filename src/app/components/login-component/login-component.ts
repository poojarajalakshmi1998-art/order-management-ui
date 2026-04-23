import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../../services/authservice';

@Component({
  selector: 'app-login-component',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login-component.html'
})
export class LoginComponent {

  username: string = '';
  password: string = '';

  constructor(private http: HttpClient, private router: Router,private authService: AuthService) {}

  login() {

  const request = {
    username: this.username.trim(),
    password: this.password.trim()
  };

  console.log('Request:', request);

  this.http.post<any>(
    'http://localhost:8085/auth/login',
    request,
    {
      headers: { 'Content-Type': 'application/json' }
    }
  ).subscribe({
    next: (res) => {
      console.log('Response:', res);

      localStorage.setItem('token', res.accessToken);

      alert('Login Success ✅');
      this.router.navigate(['/orders']);
    },
    error: (err) => {
      console.log('ERROR:', err);
      alert('Invalid credentials ❌');
    }
  });
}

goToRegister() {
  this.router.navigate(['/register']);
}
}