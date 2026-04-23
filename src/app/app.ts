import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet, Router } from '@angular/router';
import { AuthService } from './services/authservice';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './app.html'
})
export class App {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  // ✅ use service instead of localStorage directly
  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  // ✅ logout method
  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}