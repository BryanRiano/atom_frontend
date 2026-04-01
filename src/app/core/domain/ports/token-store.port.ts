export interface TokenStorePort {
  getAccessToken(): string | null;
  setAccessToken(token: string): void;
  clear(): void;
}
