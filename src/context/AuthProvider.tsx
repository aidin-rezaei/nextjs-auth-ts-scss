'use client'
import { User } from '@/types/user'
import React, { createContext, useState, useEffect } from 'react'

interface AuthContextValue {
  user: User | null
  setUser: (u: User | null) => void
}

export const AuthContext = createContext<AuthContextValue>({ user: null, setUser: () => {} })

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user_data')
      if (raw) {
        setUser(JSON.parse(raw))
      }
    } catch (e) {
      console.error(e)
    }
  }, [])

  useEffect(() => {
    if (user) localStorage.setItem('user_data', JSON.stringify(user))
    else localStorage.removeItem('user_data')
  }, [user])

  return <AuthContext.Provider value={{ user, setUser }}>{children}</AuthContext.Provider>
}