'use client'
import React from 'react'
import '../app/globals.scss'
import { AuthProvider } from '@/context/AuthProvider'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <html lang="fa">
        <head />
        <body>{children}</body>
      </html>
    </AuthProvider>
  )
}