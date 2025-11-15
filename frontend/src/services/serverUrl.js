// Use environment variable if available, otherwise use Render backend URL
const SERVER_URL = (import.meta.env.VITE_API_BASE_URL || 'https://freshbasket-backend-xs7u.onrender.com').replace(/\/$/, '')

// Log the API URL in both development and production for debugging
console.log('🔗 API Base URL:', SERVER_URL)
console.log('🔗 Environment Variable:', import.meta.env.VITE_API_BASE_URL || 'Not set (using fallback)')

export default SERVER_URL
