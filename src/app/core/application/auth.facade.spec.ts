import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { AuthFacade } from './auth.facade';
import { AUTH_GATEWAY, TOKEN_STORE } from '../tokens/injection-tokens';
import type { AuthGatewayPort } from '../domain/ports/auth-gateway.port';
import type { TokenStorePort } from '../domain/ports/token-store.port';

describe('AuthFacade', () => {
  let facade: AuthFacade;
  let gateway: jasmine.SpyObj<AuthGatewayPort>;
  let store: jasmine.SpyObj<TokenStorePort>;

  beforeEach(() => {
    gateway = jasmine.createSpyObj('AuthGateway', ['lookupByEmail', 'login', 'register']);
    store = jasmine.createSpyObj('TokenStore', ['getAccessToken', 'setAccessToken', 'clear']);
    TestBed.configureTestingModule({
      providers: [
        AuthFacade,
        { provide: AUTH_GATEWAY, useValue: gateway },
        { provide: TOKEN_STORE, useValue: store },
      ],
    });
    facade = TestBed.inject(AuthFacade);
  });

  it('loginAndStore saves token', (done) => {
    gateway.login.and.returnValue(of({ accessToken: 't1' }));
    facade.loginAndStore('a@b.com').subscribe(() => {
      expect(store.setAccessToken).toHaveBeenCalledWith('t1');
      done();
    });
  });
});
