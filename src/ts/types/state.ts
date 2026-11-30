import type { CurrentUser } from './auth.ts';

export interface StateObject {
  currentUser: CurrentUser | null;
  isLoggedIn: boolean;
  credits: number | null;
}
