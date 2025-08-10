'use client'
import React, { forwardRef } from 'react'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string | undefined
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, ...rest }, ref) => {
  return (
    <div className="input-wrapper">
      {label && <label className="input-label">{label}</label>}
      <input ref={ref} className={`input ${error ? 'input--error' : ''}`} {...rest} />
      {error && <div className="input-error">{error}</div>}
      <style jsx>{`
        .input-wrapper{margin-bottom:12px}
        .input{width:100%;padding:10px;border:1px solid #ddd;border-radius:6px}
        .input--error{border-color:#e23434}
        .input-label{display:block;margin-bottom:6px}
        .input-error{color:#e23434;font-size:13px;margin-top:6px}
      `}</style>
    </div>
  )
})
Input.displayName = 'Input'
export default Input