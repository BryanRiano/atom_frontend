import { Injectable } from '@angular/core';
import type { TokenStorePort } from '../domain/ports/token-store.port';

const KEY = 'atom_access_token';

@Injectable({ providedIn: 'root' })
export class SessionTokenStore implements TokenStorePort {
  getAccessToken(): string | null {
    return sessionStorage.getItem(KEY);
  }

  setAccessToken(token: string): void {
    sessionStorage.setItem(KEY, token);
  }

  clear(): void {
    sessionStorage.removeItem(KEY);
  }
}
