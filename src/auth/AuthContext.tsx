import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import type { AuthContextType, AuthAccount, User } from '../types'

const AuthContext = createContext<AuthContextType | null>(null)

const ACCOUNTS: AuthAccount[] = [
  { id: 1, name: 'Admin User',  email: 'admin@demo.com', password: 'admin123', role: 'admin' },
  { id: 2, name: 'Normal User', email: 'user@demo.com',  password: 'user123',  role: 'user'  },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(
    () => JSON.parse(localStorage.getItem('emp_user') || 'null')
  )

  const login = (email: string, password: string): User => {
    const found = ACCOUNTS.find(a => a.email === email && a.password === password)
    if (!found) throw new Error('Invalid credentials')
    const { password: _, ...safe } = found
    setUser(safe)
    localStorage.setItem('emp_user', JSON.stringify(safe))
    return safe
  }

  const signup = (name: string, email: string, password: string): User => {
    if (ACCOUNTS.find(a => a.email === email)) throw new Error('Email already registered')
    const newUser: User = { id: Date.now(), name, email, role: 'user' }
    ACCOUNTS.push({ ...newUser, password })
    setUser(newUser)
    localStorage.setItem('emp_user', JSON.stringify(newUser))
    return newUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('emp_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}