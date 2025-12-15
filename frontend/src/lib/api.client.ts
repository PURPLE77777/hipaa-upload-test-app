import { env } from '@/config/env.config'
import { MESSAGES } from '@/constants'
import { ApiError } from '@/types'
import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, HttpStatusCode } from 'axios'

class ApiClient {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: env.apiUrl,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
      withCredentials: true,
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    this.client.interceptors.request.use(
      (config) => {
        config.withCredentials = true
        return config
      },
      (error) => {
        return Promise.reject(error)
      }
    )

    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError<ApiError>) => {
        if (error.response) {
          const { status, data } = error.response
          const requestUrl = error.config?.url || ''
          
          if (status === HttpStatusCode.Unauthorized) {
            if (!requestUrl.includes('/auth/me')) {
              this.handleUnauthorized()
            }
            
            return Promise.reject({
              message: data.message || MESSAGES.ERROR.SESSION_EXPIRED,
              statusCode: status,
            })
          }

          if (status === HttpStatusCode.Forbidden) {
            return Promise.reject({
              message: data.message || MESSAGES.ERROR.UNAUTHORIZED,
              statusCode: status,
            })
          }

          if (status === HttpStatusCode.BadRequest) {
            return Promise.reject({
              message: data.message || MESSAGES.ERROR.VALIDATION_ERROR,
              statusCode: status,
            })
          }

          if (status >= HttpStatusCode.InternalServerError) {
            return Promise.reject({
              message: data.message || MESSAGES.ERROR.SERVER_ERROR,
              statusCode: status,
            })
          }

          return Promise.reject({
            message: data.message || MESSAGES.ERROR.GENERIC,
            statusCode: status,
          })
        }

        if (error.request) {
          return Promise.reject({
            message: MESSAGES.ERROR.NETWORK,
            statusCode: 0,
          })
        }

        return Promise.reject({
          message: error.message || MESSAGES.ERROR.GENERIC,
          statusCode: 0,
        })
      }
    )
  }

  private handleUnauthorized() {
    if (typeof window !== 'undefined') {
      const currentPath = window.location.pathname
      const publicPaths = ['/', '/login']
      
      if (!publicPaths.includes(currentPath)) {
        window.location.href = '/login'
      }
    }
  }

  async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.get<T>(url, config)
    return response.data
  }

  async post<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.client.post<T>(url, data, config)
    return response.data
  }

  async put<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.client.put<T>(url, data, config)
    return response.data
  }

  async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.delete<T>(url, config)
    return response.data
  }

  async patch<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.client.patch<T>(url, data, config)
    return response.data
  }

  getRawClient(): AxiosInstance {
    return this.client
  }
}

export const apiClient = new ApiClient()

