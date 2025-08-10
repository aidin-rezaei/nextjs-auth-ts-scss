'use client'
import React from 'react'
import LoginForm from '../../components/auth/LoginForm'
import styles from './auth.module.scss'

export default function AuthPage() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h2>ورود</h2>
        <LoginForm />
      </div>
    </div>
  )
}