import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class HttpStatusService {
  private activeRequests = 0;
  readonly loading = signal(false);

  startRequest(): void {
    this.activeRequests += 1;
    this.loading.set(true);
  }

  finishRequest(): void {
    this.activeRequests = Math.max(0, this.activeRequests - 1);
    this.loading.set(this.activeRequests > 0);
  }
}
