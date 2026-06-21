export interface User {
  id: string;
  username: string;
  email: string;
  phone: string;
  avatarUrl: string;
  createdAt?: string;
}

export interface AuthResponse {
  success: boolean;
  data: {
    user: User;
    token: string;
  };
}

export interface MeResponse {
  success: boolean;
  data: {
    user: User;
  };
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
}

export interface UpdateProfilePayload {
  username?: string;
  phone?: string;
  avatarUrl?: string;
}

export interface UpdatePasswordPayload {
  oldPassword: string;
  newPassword: string;
}
