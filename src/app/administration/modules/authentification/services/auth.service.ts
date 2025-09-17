import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TokenStorageService } from './token-storage.service';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient , private tokenStorage: TokenStorageService) {}

  completeActivation(token: string, password: string, confirmPassword: string): Observable<any> {
    return this.http.post('http://localhost:8080/api/auth/complete-activation', {
      token,
      password,
      confirmPassword
    });
  }

  login(credentials: {username: string, password: string}): Observable<any> {
    return this.http.post('http://localhost:8080/api/auth/login', credentials);
  }

  changePassword(oldPassword: string, newPassword: string): Observable<any> {
    const user = this.tokenStorage.getUser();
    return this.http.post(`http://localhost:8080/api/auth/change_password`, {
      username: user.username,
      oldPassword,
      newPassword,
      confirmPassword: newPassword
    }, {
      headers: { 'Content-Type': 'application/json' }
    });
  }






}

