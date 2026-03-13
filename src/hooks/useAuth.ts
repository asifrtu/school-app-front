import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/app/store/hooks'
import { login, register, logout, clearError } from '@/features/auth/authSlice'
import type { LoginCredentials, RegisterCredentials } from '@/features/auth/auth.types'

export function useAuth() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { user, isAuthenticated, isLoading, error } = useAppSelector((state) => state.auth)

  const handleLogin = useCallback(
    async (credentials: LoginCredentials) => {
      const result = await dispatch(login(credentials))
      if (login.fulfilled.match(result)) {
        navigate('/dashboard')
      }
      return result
    },
    [dispatch, navigate]
  )

  const handleRegister = useCallback(
    async (credentials: RegisterCredentials) => {
      const result = await dispatch(register(credentials))
      if (register.fulfilled.match(result)) {
        navigate('/dashboard')
      }
      return result
    },
    [dispatch, navigate]
  )

  const handleLogout = useCallback(() => {
    dispatch(logout())
    navigate('/login')
  }, [dispatch, navigate])

  const handleClearError = useCallback(() => {
    dispatch(clearError())
  }, [dispatch])

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
    clearError: handleClearError,
  }
}
