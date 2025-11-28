import { createContext, useContext, useState } from 'react'
import { router } from '@inertiajs/react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  return context
}

export const AuthProvider = ({ children, initialUser }) => {
  const [user, setUser] = useState(initialUser)

  const login = (credentials) => {
    router.post('/login', credentials, {
      onSuccess: () => {
        setUser(initialUser)
      }
    })
  }

  const register = (data) => {
    router.post('/register', data, {
      onSuccess: () => {
        setUser(initialUser)
      }
    })
  }

  const logout = () => {
    router.post('/logout', {}, {
      onSuccess: () => {
        setUser(null)
      }
    })
  }

  const value = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}