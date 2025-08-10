'use client'
import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import Button from '../ui/Button'
import Input from '../ui/Input'
import { LoginSchema, loginSchema } from '@/utils/validation'


export default function LoginForm() {
  const { setUser } = useAuth()
  const router = useRouter()

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    mode: 'onSubmit'
  })
  const onSubmit = async () => {
    try {
      const res = await fetch('https://randomuser.me/api/?results=1&nat=us')
      const json = await res.json()
      const person = json.results[0]
      setUser(person)
      router.push('/dashboard')
    } catch (e) {
      console.error(e)
      alert('خطا در دریافت اطلاعات کاربر. لطفاً دوباره تلاش کنید.')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{maxWidth:420}}>
      <Input label="شماره موبایل" placeholder="09xxxxxxxxx" {...register('phone')} error={errors.phone?.message} />
      <div style={{marginTop:12}}>
        <Button type="submit" disabled={isSubmitting}>Login</Button>
      </div>
    </form>
  )
}