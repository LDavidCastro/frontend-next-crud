export interface User {
  email: string;
  nombre?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  nombre: string;
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  user?: User;
}
