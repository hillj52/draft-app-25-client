import { Injectable, OnDestroy, OnInit } from '@angular/core';
import { TokenService } from './token.service';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AuthService implements OnInit, OnDestroy {
  constructor(private _tokenService: TokenService, private _http: HttpClient) {}

  public isAuthenticated(): boolean {
    const token = this._tokenService.getToken();
    return !!token;
  }

  public ngOnInit(): void {
    this._tokenService.removeToken();
  }

  public ngOnDestroy(): void {
    this._tokenService.removeToken();
  }

  public login(email: string, password: string): void {
    this._http
      .post<{ id: number; email: string; access_token: string }>(
        'http://localhost:3000/auth/signin',
        {
          email,
          password,
        }
      )
      .subscribe(({ access_token }) => {
        this._tokenService.setToken(access_token);
      });
  }
}
