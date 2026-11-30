export interface AuthUser {
  name: string;
  email: string;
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
