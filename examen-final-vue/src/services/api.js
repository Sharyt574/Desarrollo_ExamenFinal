import axios from 'axios'

// IMPORTANTE: Reemplaza esta URL con tu URL de MockAPI
const API_URL = 'https://6939f645c8d59937aa0973ad.mockapi.io/'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Servicio de Autenticación
export const authService = {
  // Login - Verifica credenciales contra la API de usuarios
  async login(username, password) {
    try {
      const response = await api.get('/users')
      const user = response.data.find(
        u => u.username === username && u.password === password
      )
      
      if (user) {
        // Generar un token simulado
        const token = btoa(`${username}:${Date.now()}`)
        localStorage.setItem('authToken', token)
        localStorage.setItem('currentUser', JSON.stringify(user))
        return { success: true, user }
      }
      
      return { success: false, message: 'Credenciales inválidas' }
    } catch (error) {
      console.error('Error en login:', error)
      return { success: false, message: 'Error al conectar con el servidor' }
    }
  },

  // Logout
  logout() {
    localStorage.removeItem('authToken')
    localStorage.removeItem('currentUser')
  },

  // Verificar si está autenticado
  isAuthenticated() {
    return !!localStorage.getItem('authToken')
  },

  // Obtener usuario actual
  getCurrentUser() {
    const user = localStorage.getItem('currentUser')
    return user ? JSON.parse(user) : null
  }
}

// Servicio de Usuarios
export const userService = {
  // Obtener todos los usuarios
  async getAll() {
    const response = await api.get('/users')
    return response.data
  },

  // Obtener un usuario por ID
  async getById(id) {
    const response = await api.get(`/users/${id}`)
    return response.data
  },

  // Crear usuario
  async create(userData) {
    const response = await api.post('/users', userData)
    return response.data
  },

  // Actualizar usuario
  async update(id, userData) {
    const response = await api.put(`/users/${id}`, userData)
    return response.data
  },

  // Eliminar usuario
  async delete(id) {
    const response = await api.delete(`/users/${id}`)
    return response.data
  }
}

// Servicio de Productos
export const productService = {
  // Obtener todos los productos
  async getAll() {
    const response = await api.get('/products')
    return response.data
  },

  // Obtener un producto por ID
  async getById(id) {
    const response = await api.get(`/products/${id}`)
    return response.data
  },

  // Crear producto
  async create(productData) {
    const response = await api.post('/products', productData)
    return response.data
  },

  // Actualizar producto
  async update(id, productData) {
    const response = await api.put(`/products/${id}`, productData)
    return response.data
  },

  // Eliminar producto
  async delete(id) {
    const response = await api.delete(`/products/${id}`)
    return response.data
  }
}

export default api