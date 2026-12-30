import { HttpInterceptorFn } from '@angular/common/http';
import { tap,catchError,throwError } from 'rxjs';

export const logginginterceptorInterceptor: HttpInterceptorFn = (req, next) => {

  console.log('Outgoing Request:', req.url);

  return next(req).pipe(

    tap(response => {
      console.log('Incoming Response:', response);
    }),

    catchError(error => {
      console.log('HTTP Error:', error);
      return throwError(() => error);
    })

  );

};


