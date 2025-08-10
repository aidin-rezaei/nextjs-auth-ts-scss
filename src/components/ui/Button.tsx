'use client'
import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

export default function Button({ children, ...rest }: ButtonProps) {
  return (
    <button {...rest} className={`btn`}>
      {children}
      <style jsx>{`
        .btn{padding:10px 14px;border-radius:8px;border:0;background:#2563eb;color:white;cursor:pointer}
        .btn:disabled{opacity:0.6;cursor:not-allowed}
      `}</style>
    </button>
  )
}