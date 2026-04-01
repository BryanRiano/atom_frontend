import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { TOKEN_STORE } from '../tokens/injection-tokens';

export const loginGuard: CanActivateFn = () => {
  const store = inject(TOKEN_STORE);
  const router = inject(Router);
  if (store.getAccessToken()) {
    return router.createUrlTree(['/tasks']);
  }
  return true;
};
