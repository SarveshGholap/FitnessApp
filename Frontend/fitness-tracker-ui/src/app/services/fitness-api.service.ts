import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FitnessApiService {
  private readonly apiBaseUrl = 'https://localhost:7268/api';
  // private readonly tokenKey = 'fitness_token';
  private accessToken: string = '';

  authheaders =  this.authHeaders();

  constructor(private readonly http: HttpClient) {}

  register(payload: RegisterRequest): Observable<string> {
    return this.http.post(`${this.apiBaseUrl}/Auth/register`, payload, { responseType: 'text' });
  }

  // login(payload: LoginRequest): Observable<LoginResponse> {
  //   return this.http.post<LoginResponse>(`${this.apiBaseUrl}/Auth/login`, payload);
  // }
  login(data: any) {
     return this.http.post<any>('https://localhost:7268/api/Auth/login', data,{
      withCredentials: true,
     }).pipe(
      tap((response) => {
        this.setToken(response.accessToken);
      })
     );
  }

  getWorkouts(): Observable<Workout[]> {
    return this.http.get<Workout[]>(`${this.apiBaseUrl}/Workout`, { headers: this.authHeaders() });
  }

  addWorkout(payload: WorkoutCreateRequest): Observable<Workout> {
    return this.http.post<Workout>(`${this.apiBaseUrl}/Workout`, payload, { headers: this.authHeaders() });
  }

  getToken(): string {
    // return localStorage.getItem(this.tokenKey) ?? '';
    return this.accessToken;
  }

  setToken(token: string): void {
    // localStorage.setItem(this.tokenKey, token);
    this.accessToken = token;
  }

  clearToken(): void {
    // localStorage.removeItem(this.tokenKey);
  }

  refreshToken() {
    return this.http.post<any>('http://localhost:7268/api/Auth/refresh', {}, { withCredentials: true }).pipe(
      tap((response) => {
        this.setToken(response.accessToken);
      })
    );
  }

  logout() {
    this.accessToken = '';
    return this.http.post<any>('http://localhost:7268/api/Auth/logout', {}, { withCredentials: true });
  }

  isLoggedIn(): boolean {
    return this.getToken().length > 0;
  }

  private authHeaders(): HttpHeaders {
    const headers = new HttpHeaders({
    Authorization: `Bearer ${this.accessToken}`
  });
  
  // LOG THIS TO VERIFY:
  console.log('Generated Header:', headers.get('Authorization')); 
  
  return headers;
  }
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface Workout {
  id: number;
  name: string;
  duration: number;
  caloriesBurned: number;
  date: string;
  userId: number;
  // user: String;
}

export interface WorkoutCreateRequest {
  name: string;
  duration: number;
  caloriesBurned: number;
  date: string;
}
