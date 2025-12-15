'use client'

import { APP_CONFIG } from '@/constants'
import { useAuth } from '@/hooks'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

const Home = () => {
  const { isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push('/upload')
    }
  }, [isAuthenticated, isLoading, router])

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="min-h-screen max-w-6xl mx-auto px-4 py-16 flex flex-col items-center justify-between">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            {APP_CONFIG.NAME}
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            {APP_CONFIG.DESCRIPTION}
          </p>
        </div>
          
        <div className="flex gap-4 justify-center">
          <Link href="/login" className="btn btn-primary text-lg px-8 py-3">
            Get Started
          </Link>
        </div>

        <footer className="mt-16 text-center text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()} {APP_CONFIG.NAME} v
            {APP_CONFIG.VERSION}
          </p>
          <p className="mt-2">
            Built with Next.js and NestJS
          </p>
        </footer>
      </div>
    </main>
  )
}

export default Home
