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
      state.currentUser = currentUser;
      state.isLoggedIn = true;
      return true as boolean;
    } else {
      return false as boolean; // No user logged in
    }
  } catch (error) {
    console.error('State hydration failed: ', error); // Bypass linting for now with console.error
    return false as boolean;
  }
}

export async function register(userInput: RegisterBody): Promise<boolean> {
  try {
    await registerUser(userInput);
    return true as boolean; // Add success notification
  } catch (error) {
    console.error('Failed to register: ', error);
    return false as boolean; // Add custom error handling later on
  }
}

export async function logIn(userInput: LoginBody): Promise<boolean> {
  try {
    const response = await loginUser(userInput);
    if (!response) {
      return false as boolean;
    }
    const { accessToken, ...userData } = response.data;

    writeToken(accessToken);
    writeCurrentUser(userData);

    state.currentUser = userData;
    state.isLoggedIn = true;

    return true as boolean; // Add success notification
  } catch (error) {
    console.error('Failed to log in: ', error);
    return false as boolean; // Add custom error handling later on
  }
}

export function logOut(): void {
  deleteToken();
  deleteCurrentUser();

  state.currentUser = null;
  state.isLoggedIn = false;
  state.credits = null;
  // Add success notification
}
