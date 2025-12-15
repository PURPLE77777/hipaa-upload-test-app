'use client'

import Loading from '@/components/Loading'
import LoginForm from '@/components/LoginForm'
import { APP_CONFIG } from '@/constants'
import { useAuth } from '@/hooks'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

const LoginPage = () => {
  const { isAuthenticated, isLoading, error, login } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/upload')
    }
  }, [isAuthenticated, router])

  const handleLoginSubmit = async (username: string, password: string) => {
    await login({ username, password })
  }

  if (isLoading || isAuthenticated) {
    return <Loading />
  }

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {APP_CONFIG.NAME}
          </h1>
          <p className="text-gray-600">{APP_CONFIG.DESCRIPTION}</p>
        </header>

        <LoginForm
          onLoginSuccess={() => router.push('/upload')}
          error={error}
          isLoading={isLoading}
          onSubmit={handleLoginSubmit}
        />
      </div>
    </main>
  )
}

export default LoginPage

