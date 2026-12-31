import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})

export class AuthService {

  // Token store பண்ணுவதற்கு
  private token: string | null = null;

  // Token set பண்ணுவது
  setToken(token: string) {
    this.token = token;
  }

  // Token get பண்ணுவது
  getToken() {
    return this.token;
  }

}

