import { Observable } from 'rxjs';
import type { User } from '../user.model';

export interface AuthGatewayPort {
  lookupByEmail(email: string): Observable<User | null>;
  login(email: string): Observable<{ accessToken: string }>;
  register(email: string): Observable<{ accessToken: string; user: User }>;
}
