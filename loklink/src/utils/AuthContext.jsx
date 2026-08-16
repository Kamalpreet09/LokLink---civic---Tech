import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import {
  getCurrentUser,
  setCurrentUser as persistCurrentUser,
  clearCurrentUser,
  findUserByEmail,
  saveUser,
  ensureDemoAccount,
  ensureDemoComplaints,
} from './storage.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    ensureDemoAccount()
    ensureDemoComplaints()
    setUser(getCurrentUser())
    setReady(true)
  }, [])

  const login = useCallback((email, password) => {
    const found = findUserByEmail(email)
    if (!found) return { ok: false, error: 'No account found with this email.' }
    if (found.password !== password) return { ok: false, error: 'Incorrect password.' }
    const { password: _pw, ...safeUser } = found
    persistCurrentUser(safeUser)
    setUser(safeUser)
    return { ok: true }
  }, [])

  const register = useCallback((data) => {
    if (findUserByEmail(data.email)) {
      return { ok: false, error: 'An account with this email already exists.' }
    }
    const newUser = {
      id: `user-${Date.now()}`,
      fullName: data.fullName,
      email: data.email,
      mobile: data.mobile,
      password: data.password,
      locality: data.locality || '',
      createdAt: new Date().toISOString(),
    }
    saveUser(newUser)
    const { password: _pw, ...safeUser } = newUser
    persistCurrentUser(safeUser)
    setUser(safeUser)
    return { ok: true }
  }, [])

  const logout = useCallback(() => {
    clearCurrentUser()
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, ready, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
