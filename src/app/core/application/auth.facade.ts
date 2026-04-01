import { Injectable, inject } from '@angular/core';
import { Observable, map, tap } from 'rxjs';
import { AUTH_GATEWAY, TOKEN_STORE } from '../tokens/injection-tokens';

@Injectable({ providedIn: 'root' })
export class AuthFacade {
  private readonly auth = inject(AUTH_GATEWAY);
  private readonly tokens = inject(TOKEN_STORE);

  lookup(email: string) {
    return this.auth.lookupByEmail(email);
  }

  loginAndStore(email: string): Observable<void> {
    return this.auth.login(email).pipe(
      tap((r) => this.tokens.setAccessToken(r.accessToken)),
      map(() => undefined)
    );
  }

  registerAndStore(email: string): Observable<void> {
    return this.auth.register(email).pipe(
      tap((r) => this.tokens.setAccessToken(r.accessToken)),
      map(() => undefined)
    );
  }

  logout(): void {
    this.tokens.clear();
  }

  isAuthenticated(): boolean {
    return !!this.tokens.getAccessToken();
  }
}
