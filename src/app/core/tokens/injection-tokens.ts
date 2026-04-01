import { InjectionToken } from '@angular/core';
import type { AuthGatewayPort } from '../domain/ports/auth-gateway.port';
import type { TaskGatewayPort } from '../domain/ports/task-gateway.port';
import type { TokenStorePort } from '../domain/ports/token-store.port';

export const AUTH_GATEWAY = new InjectionToken<AuthGatewayPort>('AUTH_GATEWAY');
export const TASK_GATEWAY = new InjectionToken<TaskGatewayPort>('TASK_GATEWAY');
export const TOKEN_STORE = new InjectionToken<TokenStorePort>('TOKEN_STORE');
