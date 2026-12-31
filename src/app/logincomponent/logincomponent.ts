import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-logincomponent',
  imports: [],
  templateUrl: './logincomponent.html',
  styleUrl: './logincomponent.css',
})
export class Logincomponent {

  private authService = inject(AuthService);

  login() {

    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJwcmFkZWVwIiwicm9sZSI6ImFkbWluIn0.dummy-signature';

    this.authService.setToken(token);

    console.log('Token Saved:', this.authService.getToken());

  }

}
