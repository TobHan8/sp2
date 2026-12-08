import type { Media } from '../types/listing.ts';

export interface AuthUser {
  name: string;
  email: string;
  avatar: Media;
  banner: Media;
  accessToken: string;
}

export interface RegisterBody {
  name: string;
  email: string;
  password: string;
}

export interface LoginBody {
  email: string;
  password: string;
}

export type CurrentUser = Omit<AuthUser, 'accessToken'>;
