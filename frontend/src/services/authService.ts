import { API_ROUTES } from '@/constants';
import { apiClient } from '@/lib/api.client';
import { AuthResponse, LoginCredentials, User } from '@/types';

class AuthService {

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await apiClient.post<{ user: User; message: string }>(
      `/${API_ROUTES.AUTH.BASE}/${API_ROUTES.AUTH.LOGIN}`,
      credentials
    )

    return {
      user: response.user,
    }
  }

  async logout(): Promise<void> {
    try {
      await apiClient.post(
        `/${API_ROUTES.AUTH.BASE}/${API_ROUTES.AUTH.LOGOUT}`,
        {}
      )
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      const response = await apiClient.get<{ user: User }>(
        `/${API_ROUTES.AUTH.BASE}/me`
      )
      return response.user
    } catch (error) {
      return null
    }
  }

  async isAuthenticated(): Promise<boolean> {
    const user = await this.getCurrentUser()
    return !!user
  }
}

export const authService = new AuthService()
