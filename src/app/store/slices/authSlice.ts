import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { AuthState, User } from '../../types'

const initialState: AuthState = {
  token: null,
  isAuthenticated: false,
  user: null,
  _initialized: false
}

// Función para obtener el token del localStorage
const getInitialToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('authToken')
  }
  return null
}

// Función para obtener el usuario del localStorage
const getInitialUser = (): User | null => {
  if (typeof window !== 'undefined') {
    const user = localStorage.getItem('authUser')
    return user ? JSON.parse(user) : null
  }
  return null
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload
      state.isAuthenticated = true

       // ✅ Guardar en localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('authToken', action.payload)
        localStorage.setItem('autenticated', 'true')
      }
    },
    clearToken: (state) => {
       state.token = null
      state.isAuthenticated = false
      state.user = null

      // ✅ Limpiar localStorage
      if (typeof window !== 'undefined') {
        localStorage.removeItem('authToken')
        localStorage.removeItem('autenticated')
      }
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload
    },
    initializeAuth: (state) => {
      const token = getInitialToken()
      const user = getInitialUser()
      
      state.token = token
      state.isAuthenticated = !!token
      state.user = user
    }
  },
})

export const { setToken, clearToken, setUser, initializeAuth } = authSlice.actions
export default authSlice.reducer