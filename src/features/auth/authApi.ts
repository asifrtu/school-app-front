import type { LoginCredentials, RegisterCredentials, AuthResponse } from './auth.types'

// Mock API for demonstration - replace with actual API calls
export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock validation
    if (credentials.email === 'admin@school.com' && credentials.password === 'password') {
      return {
        user: {
          id: '1',
          email: credentials.email,
          name: 'Admin User',
          role: 'admin',
        },
        token: 'mock-jwt-token-' + Date.now(),
      }
    }

    throw new Error('Invalid email or password')
  },

  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (credentials.password !== credentials.confirmPassword) {
      throw new Error('Passwords do not match')
    }

    return {
      user: {
        id: Date.now().toString(),
        email: credentials.email,
        name: credentials.name,
        role: 'teacher',
      },
      token: 'mock-jwt-token-' + Date.now(),
    }
  },

  logout: async (): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500))
  },
}
