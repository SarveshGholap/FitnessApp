import { HttpClient, HttpHandler, HttpHeaders, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {FitnessApiService} from '../.././services/fitness-api.service';
import { catchError, switchMap, throwError } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private authService: FitnessApiService, private http: HttpClient) {}

  intercept(req: HttpRequest<any>, next: HttpHandler) {
    const token = this.authService.getToken();

    let cloned = req;

    if (token) {
      cloned = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        },
        withCredentials: true
      });
    }

    return next.handle(cloned).pipe(
      catchError(err => {
        if (err.status === 401) {
          return this.handle401Error(cloned, next);
        }
        return throwError(() => err);
      })
    );
  }

  handle401Error(req: HttpRequest<any>, next: HttpHandler) {
    return this.http.post<any>('https://localhost:7268/api/Auth/refresh', {}, {
      withCredentials: true
    }).pipe(
      switchMap(res => {
        this.authService.setToken(res.accessToken);

        const cloned = req.clone({
          setHeaders: {
            Authorization: `Bearer ${res.accessToken}`
          }
        });

        return next.handle(cloned);
      }),
      catchError(err => {
        this.authService.logout();
        return throwError(() => err);
      })
    );
  }
}