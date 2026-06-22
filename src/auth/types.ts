import type { IProfile } from 'src/types/profile';

export type AuthState = {
  user: IProfile | null;
  loading: boolean;
};

export type AuthContextValue = {
  user: IProfile | null;
  loading: boolean;
  authenticated: boolean;
  unauthenticated: boolean;
  checkUserSession?: () => Promise<void>;
};
