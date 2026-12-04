import { inject, Injectable } from '@angular/core';
import { AuthResponse, LoginModel } from '../../features/auth/models/login-model';
import { Observable, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { Router } from '@angular/router';

const TOKEN_KEY = 'token';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  

  private http = inject(HttpClient);
  private router = inject(Router);
  private BASE_URL = 'api/planner/auth';

    constructor() { }



  login(auth: LoginModel):Observable<AuthResponse>{

    return this.http.post<AuthResponse>(`${this.BASE_URL}/login`,auth)
    .pipe(tap(res => this.saveToken(res.token)))

  }

  private saveToken(token:string):void{
    localStorage.setItem(TOKEN_KEY,token);
  }

  getToken():string | null{
    return localStorage.getItem(TOKEN_KEY);
  }

  isLoggedIn(): boolean{
    const token = this.getToken();
    return !! token && !this.isExpired(token)
  }

  logout():void{
    localStorage.removeItem(TOKEN_KEY);
    this.router.navigate(['/auth/login'])
  }

  private isExpired(token: string): boolean {
    try {
      const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(atob(base64));
      return payload.exp ? payload.exp * 1000 < Date.now() : false;
    } catch {
      return true; // token mal formado = no válido
    }
  }


}
