import { DEMO_ADMIN, DEMO_USER } from '../data/mockData';
import type { User } from '../types';

export interface LoginPayload {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
}

/**
 * Auth service adapter prepared for future ASP.NET Core Identity / JWT endpoints.
 * POST /api/auth/login
 * POST /api/auth/register
 * POST /api/auth/forgot-password
 * POST /api/auth/reset-password
 */
export const authService = {
  async login(payload: LoginPayload): Promise<{ user: User; token: string }> {
    const emailLower = payload.email.trim().toLowerCase();
    const isAdmin = emailLower.includes('admin');
    const baseUser = isAdmin ? DEMO_ADMIN : DEMO_USER;

    const user: User = {
      ...baseUser,
      email: payload.email.trim() || baseUser.email,
    };
    return {
      user,
      token: `demo-jwt-${isAdmin ? 'admin' : 'user'}-${Date.now()}`,
    };
  },

  async register(payload: RegisterPayload): Promise<{ user: User; token: string }> {
    const user: User = {
      ...DEMO_USER,
      id: `usr-${Date.now()}`,
      fullName: payload.fullName.trim(),
      email: payload.email.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    return {
      user,
      token: `demo-jwt-user-${Date.now()}`,
    };
  },

  async requestPasswordReset(email: string): Promise<{ success: boolean; message: string }> {
    return {
      success: Boolean(email.trim()),
      message: `If an account exists for ${email.trim()}, a password reset link has been simulated.`,
    };
  },

  async resetPassword(newPassword: string): Promise<{ success: boolean; message: string }> {
    if (newPassword.length < 8) {
      return { success: false, message: 'Password must be at least 8 characters long.' };
    }
    return { success: true, message: 'Password updated for this demo session.' };
  },
};
