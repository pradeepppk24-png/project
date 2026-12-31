import { HttpInterceptorFn } from '@angular/common/http';
import { tap , catchError , throwError } from 'rxjs';

export const httpInterceptor: HttpInterceptorFn = (req, next) => {

  // Start loading
  console.log('HTTP Request:', req.method, req.url);

  return next(req).pipe(

    tap({
      next: (event) => {
        console.log('HTTP Response:', event);
      }
    }),

    catchError((error) => {
      console.error('HTTP Error:', error.message);
      return throwError(() => error);
    })

  );
};

