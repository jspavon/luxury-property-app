'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAppSelector } from '../hooks/useAppSelector'
import PropertyList from '../components/PropertyList'
import { api } from '../services/api'

export default function PropertiesPage() {
  const { token, isAuthenticated } = useAppSelector((state) => state.auth)
  const router = useRouter()
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    setIsInitialized(true)
  }, [])

useEffect(() => {
    if (!isInitialized) return

    if (!token) {
      router.push('/token')
    }
  }, [token, isInitialized, router])


  if (!isInitialized) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return <PropertyList />
}