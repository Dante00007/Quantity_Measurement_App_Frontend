import { Component, inject } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true, // Assuming you're using standalone based on your imports
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  router = inject(Router);
  authService = inject(AuthService);
  isHomePage(): boolean {
    return this.router.url === '/';
  }

  onLogout() {
    this.authService.logout().subscribe();
    this.router.navigate(['/']);
  }
}