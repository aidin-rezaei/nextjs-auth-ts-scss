'use client'
import React, { useEffect } from 'react'
import styles from './dashboard.module.scss'
import { useRouter } from 'next/navigation'
import { useAuth } from '../../hooks/useAuth'
import Image from 'next/image'

export default function DashboardPage() {
  const { user, setUser } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) router.replace('/auth')
  }, [user, router])

  if (!user) return null

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>Welcome to the Dashboard</h1>
        <p>سلام {user.name.first} {user.name.last}</p>
        <Image
          src={typeof user.picture === 'string' ? user.picture : user.picture?.large}
          alt="avatar"
          className={styles.avatar}
          width={100}
          height={100}
        />
        
        <div className={styles.details}>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Username:</strong> {user.login.username}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Cell:</strong> {user.cell}</p>
          <p><strong>Age:</strong> {user.dob.age}</p>
          <p><strong>Location:</strong> {user.location.city}, {user.location.state}, {user.location.country}</p>
          <p><strong>Coordinates:</strong> {user.location.coordinates.latitude}, {user.location.coordinates.longitude}</p>
          <p><strong>Timezone:</strong> {user.location.timezone.description}</p>
        </div>

        <button 
          onClick={() => { setUser(null); router.push('/auth') }} 
          className={styles.logout}
        >
          Logout
        </button>
      </div>
    </div>
  )
}
