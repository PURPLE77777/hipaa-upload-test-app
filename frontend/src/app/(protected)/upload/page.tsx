'use client'

import Loading from '@/components/Loading'
import UploadForm from '@/components/UploadForm'
import { APP_CONFIG } from '@/constants'
import { useAuth } from '@/hooks'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

const UploadPage = () => {
  const { isAuthenticated, isLoading, user, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, isLoading, router])

  if (isLoading) {
    return <Loading />
  }

  if (!isAuthenticated) {
    return <Loading />
  }

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {APP_CONFIG.NAME}
              </h1>
              <p className="text-gray-600">{APP_CONFIG.DESCRIPTION}</p>
            </div>
          </div>

          <div className="flex justify-between items-center p-4 bg-white rounded-lg shadow">
            <div className="text-sm text-gray-600">
              Welcome, <span className="font-medium">{user?.username}</span>{' '}
              <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
                {user?.role}
              </span>
            </div>
            <button onClick={handleLogout} className="btn btn-secondary">
              Logout
            </button>
          </div>
        </header>

        <UploadForm />
      </div>
    </main>
  )
}

export default UploadPage

