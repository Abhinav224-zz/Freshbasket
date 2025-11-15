import axios from 'axios'
import SERVER_URL from './serverUrl'

// Log the API URL for debugging (both dev and production)
console.log('🔗 API Base URL configured:', SERVER_URL)

const api = axios.create({
  baseURL: SERVER_URL,
  headers: { 'Content-Type': 'application/json' },
})

// Add request interceptor to log all requests
api.interceptors.request.use(
  (config) => {
    console.log('📤 API Request:', {
      method: config.method?.toUpperCase(),
      url: config.url,
      baseURL: config.baseURL,
      fullURL: `${config.baseURL}${config.url}`,
    })
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log('✅ API Response:', {
      status: response.status,
      url: response.config?.url,
    })
    return response
  },
  (error) => {
    console.error('❌ API Error:', {
      message: error.message,
      code: error.code,
      status: error.response?.status,
      statusText: error.response?.statusText,
      url: error.config?.url,
      baseURL: error.config?.baseURL,
      fullURL: error.config?.baseURL + error.config?.url,
      responseData: error.response?.data,
    })
    return Promise.reject(error)
  }
)

export const getProducts = async () => {
  const response = await api.get('/products')
  return response.data
}

export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`)
  return response.data
}

export const createOrder = async (orderData) => {
  const response = await api.post('/orders', orderData)
  return response.data
}

export default api