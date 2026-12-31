import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);

  // Service-லிருந்து token எடுக்கிறோம்
  const token = authService.getToken();

  // Token இருந்தால்
  if (token) {

    const newRequest = req.clone({

      setHeaders: {
        Authorization: `Bearer ${token}`
      }

    });

    return next(newRequest);
  }

  // Token இல்லையென்றால் normal request
  return next(req);

};