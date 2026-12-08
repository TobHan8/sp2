import type { StateObject } from '../types/state.ts';
import type { RegisterBody, LoginBody } from '../types/auth.ts';
import {
  writeToken,
  readToken,
  deleteToken,
  writeCurrentUser,
  readCurrentUser,
  deleteCurrentUser,
} from '../storage/store.ts';
import { registerUser, loginUser } from '../services/authService.ts';
import { logError } from '../utils/logger.ts';
import { displayToast } from '../components/toast.ts';
import { getProfile } from '../services/profileService.ts';

export const state: StateObject = {
  currentUser: null,
  isLoggedIn: false,
  credits: null,
};

export function hydrateState(): boolean {
  try {
    const token = readToken();
    const currentUser = readCurrentUser();

    if (currentUser && token !== null) {
      // User is logged in
      state.currentUser = currentUser;
      state.isLoggedIn = true;
      return true as boolean;
    } else {
      state.currentUser = null;
      state.isLoggedIn = false;
      return false as boolean; // No user logged in
    }
  } catch (error) {
    logError(error); // Log only in development
    logOut(); // Clear localStorage if data is corrupted
    return false as boolean;
  }
}

export async function register(userInput: RegisterBody): Promise<void> {
  const response = await registerUser(userInput);
  if (!response) {
    throw new Error('Failed to register! Please try again');
  }
}

export async function logIn(userInput: LoginBody): Promise<void> {
  const response = await loginUser(userInput);
  if (!response) {
    throw new Error('Failed to log in! Please try again');
  }

  const { accessToken, ...userData } = response.data;

  writeToken(accessToken);
  writeCurrentUser(userData);

  state.currentUser = userData;
  state.isLoggedIn = true;
}

export function logOut(): void {
  deleteToken();
  deleteCurrentUser();

  state.currentUser = null;
  state.isLoggedIn = false;
  state.credits = null;

  displayToast('Success!', 'You have been logged out', 'success');
}

export async function getCredits(): Promise<void> {
  if (!state.currentUser) {
    return;
  }
  const response = await getProfile(state.currentUser.name);
  if (response) {
    state.credits = response.data.credits;
  }
}
