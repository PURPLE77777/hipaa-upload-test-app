import { MESSAGES } from '@/constants'
import { authService } from '@/services/authService'
import { LoginCredentials, User } from '@/types'
import { useCallback, useEffect, useState } from 'react'

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const initAuth = async () => {
      try {
        const currentUser = await authService.getCurrentUser()
        setIsAuthenticated(!!currentUser)
        setUser(currentUser)
      } catch (error) {
        setIsAuthenticated(false)
        setUser(null)
      } finally {
        setIsLoading(false)
      }
    }

    initAuth()
  }, [])

  const login = useCallback(async (credentials: LoginCredentials) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await authService.login(credentials)
      setUser(response.user)
      setIsAuthenticated(true)
      return response
    } catch (err: any) {
      const errorMessage = err.message || MESSAGES.ERROR.GENERIC
      setError(errorMessage)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await authService.logout()
    } finally {
      setUser(null)
      setIsAuthenticated(false)
      setError(null)
    }
  }, [])

  const refreshUser = useCallback(async () => {
    try {
      const currentUser = await authService.getCurrentUser()
      setUser(currentUser)
      setIsAuthenticated(!!currentUser)
    } catch (error) {
      setUser(null)
      setIsAuthenticated(false)
    }
  }, [])

  const hasPermission = useCallback(
    (permission: string): boolean => {
      if (!user) return false
      // Implement role-based permission checking here
      return true
    },
    [user]
  )

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    logout,
    refreshUser,
    hasPermission,
  }
}
