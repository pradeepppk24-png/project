import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, finalize, retry, tap, throwError, timer } from 'rxjs';
import { HttpStatusService } from './http-status';

export const httpInterceptor: HttpInterceptorFn = (request, next) => {
  const status = inject(HttpStatusService);
  status.startRequest();
  console.debug(`[HTTP] ${request.method} ${request.url}`);

  return next(request).pipe(
    retry({
      count: request.method === 'GET' ? 1 : 0,
      delay: (error: { status?: number }) => {
        if (error.status === 0 || (error.status !== undefined && error.status >= 500)) {
          return timer(250);
        }
        return throwError(() => error);
      },
    }),
    tap((event) => {
      if (event instanceof HttpResponse) {
        console.debug(`[HTTP] ${request.method} ${request.url} -> ${event.status}`);
      }
    }),
    catchError((error: unknown) => {
      console.error(`[HTTP] ${request.method} ${request.url} failed`, error);
      return throwError(() => error);
    }),
    finalize(() => status.finishRequest()),
  );
};