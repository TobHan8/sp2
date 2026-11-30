import type { CurrentUser } from '../types/auth.ts';

export function writeToken(accessToken: string) {
  try {
    localStorage.setItem('accessToken', accessToken);
  } catch (error) {
    // Add custom error handling later on
    console.error('Failed to write Token to localStorage: ' + error); // Console error to bypass linting for now
    throw error;
  }
}

export function readToken(): string | null {
  try {
    return localStorage.getItem('accessToken');
  } catch (error) {
    // Add custom error handling later on
    console.error('Failed to read Token from localStorage: ' + error); // Console error to bypass linting for now
    throw error;
  }
}

export function deleteToken(): void {
  try {
    localStorage.removeItem('accessToken');
  } catch (error) {
    // Add custom error handling later on
    console.error('Failed to delete Token from localStorage: ' + error); // Console error to bypass linting for now
    throw error;
  }
}

export function writeCurrentUser(currentUser: CurrentUser): void {
  try {
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
  } catch (error) {
    // Add custom error handling later on
    console.error('Failed to write currentUser to localStorage: ' + error); // Console error to bypass linting for now
    throw error;
  }
}

export function readCurrentUser(): CurrentUser | null {
  try {
    const rawString = localStorage.getItem('currentUser');
    if (rawString === null) {
      return null;
    }
    return JSON.parse(rawString) as CurrentUser;
  } catch (error) {
    // Add custom error handling later on
    console.error('Failed to read currentUser from localStorage: ' + error); // Console error to bypass linting for now
    throw error;
  }
}

export function deleteCurrentUser(): void {
  try {
    localStorage.removeItem('currentUser');
  } catch (error) {
    // Add custom error handling later on
    console.error('Failed to delete currentUser from localStorage: ' + error); // Console error to bypass linting for now
    throw error;
  }
}
