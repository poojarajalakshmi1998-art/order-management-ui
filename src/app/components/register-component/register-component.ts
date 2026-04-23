import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/authservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-component',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register-component.html'
})
export class RegisterComponent {

  username: string = '';
  password: string = '';
  role: string = 'ROLE_USER';

  constructor(private authService: AuthService, private router: Router) {}

  register() {

    const request = {
      username: this.username.trim(),
      password: this.password.trim(),
      role: this.role
    };

    this.authService.register(request).subscribe({
  next: (res: any) => {
    alert('Registered Successfully ✅');
    this.router.navigate(['/login']);
  },
  error: (err: any) => {
    console.log(err);

    if (err.status === 200) {
      // Angular parsing issue
      alert('Registered Successfully ✅');
      this.router.navigate(['/login']);
    } else {
      alert(JSON.stringify(err.error) || 'Registration Failed ❌');
    }
  }
});
  }
}