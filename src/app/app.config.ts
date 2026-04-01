import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { AUTH_GATEWAY, TASK_GATEWAY, TOKEN_STORE } from './core/tokens/injection-tokens';
import { AuthHttpGateway } from './core/infrastructure/auth-http.gateway';
import { TaskHttpGateway } from './core/infrastructure/task-http.gateway';
import { SessionTokenStore } from './core/infrastructure/session-token.store';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideAnimationsAsync(),
    { provide: AUTH_GATEWAY, useExisting: AuthHttpGateway },
    { provide: TASK_GATEWAY, useExisting: TaskHttpGateway },
    { provide: TOKEN_STORE, useExisting: SessionTokenStore },
  ],
};
