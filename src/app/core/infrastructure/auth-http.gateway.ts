import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { AuthGatewayPort } from '../domain/ports/auth-gateway.port';
import type { User } from '../domain/user.model';

interface UserDto {
  id: string;
  email: string;
  createdAt: string;
}

interface AuthResponseDto extends UserDto {
  accessToken: string;
}

interface TokenDto {
  accessToken: string;
}

@Injectable({ providedIn: 'root' })
export class AuthHttpGateway implements AuthGatewayPort {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiBaseUrl;

  lookupByEmail(email: string): Observable<User | null> {
    return this.http.get<UserDto>(`${this.base}/v1/users/by-email`, { params: { email } }).pipe(
      map((dto) => ({ id: dto.id, email: dto.email, createdAt: dto.createdAt })),
      catchError((err: HttpErrorResponse) => (err.status === 404 ? of(null) : throwError(() => err)))
    );
  }

  login(email: string): Observable<{ accessToken: string }> {
    return this.http
      .post<TokenDto>(`${this.base}/v1/auth/login`, { email })
      .pipe(map((r) => ({ accessToken: r.accessToken })));
  }

  register(email: string): Observable<{ accessToken: string; user: User }> {
    return this.http.post<AuthResponseDto>(`${this.base}/v1/users`, { email }).pipe(
      map((r) => ({
        accessToken: r.accessToken,
        user: { id: r.id, email: r.email, createdAt: r.createdAt },
      }))
    );
  }
}
