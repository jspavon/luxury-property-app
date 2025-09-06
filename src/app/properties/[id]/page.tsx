// src/app/properties/[id]/page.tsx
'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useAppSelector } from '@/app/hooks/useAppSelector'
import PropertyDetail from '@/app/components/PropertyDetail'

export default function PropertyDetailPage() {
  const { token, isAuthenticated } = useAppSelector((state) => state.auth)
  const router = useRouter()
  const params = useParams()
  const propertyId = params.id as string
  const [isLoading, setIsLoading] = useState(true)

  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    setIsInitialized(true)
  }, [])

  useEffect(() => {
    if (!isInitialized) return

    if (!token) {
      router.push('/token')
      return
    }

    setIsLoading(false)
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

  return <PropertyDetail propertyId={propertyId} />
}