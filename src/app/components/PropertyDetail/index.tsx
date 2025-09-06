// src/components/Detail/index.tsx - Con botón de regresar
'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAppSelector } from '@/app/hooks/useAppSelector'
import { api } from '@/app/services/api'
import { Property } from '../../types'
import PropertyImage from '../propertyImage'
import Header from '../header'
import UpdateProperty from '../updatePropertyModal'
import ConfirmationModal from '../confirmationModal'

interface DetailProps {
  propertyId: string
}

const Detail = ({ propertyId }: DetailProps) => {
  const router = useRouter()
  const [property, setProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showUpdateModal, setShowUpdateModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const { token } = useAppSelector((state) => state.auth)

  useEffect(() => {
    const fetchProperty = async () => {
      if (!token || !propertyId) {
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        console.log('Fetching property detail for ID:', propertyId)
        
        const resp = await api.getPropertyDetail(propertyId, token)
        console.log('API Response:', resp)
        
        if (resp && resp.data) {
          setProperty(resp.data)
        } else {
          setError('Estructura de respuesta inesperada')
        }
      } catch (err) {
        setError('Error al cargar los detalles de la propiedad')
      } finally {
        setLoading(false)
      }
    }

    fetchProperty()
  }, [propertyId, token])

  const handleDeleteProperty = async () => {
    if (!property || !token) return
    
    try {
      await api.deleteProperty(property.id, token)
      router.push('/properties')
    } catch (err) {
      console.error('Error deleting property:', err)
      setError('Error al eliminar la propiedad')
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
        <span className="ml-4 text-gray-600">Cargando propiedad...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded max-w-md">
          <h3 className="font-bold mb-2">Error</h3>
          <p>{error}</p>
        </div>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-500 text-6xl mb-4">🏠</div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Propiedad no encontrada</h2>
          <p className="text-gray-500">La propiedad solicitada no existe o no está disponible.</p>
        </div>
      </div>
    )
  }

  const mainImage = property.propertyImages?.[0]?.file || '/placeholder-property.jpg'

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Botón de regresar */}
        <button
          onClick={() => router.push('/properties')}
          className="mb-6 flex items-center text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Volver a propiedades
        </button>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Imagen principal - CENTRADA */}
          <div className="flex justify-center items-center bg-gray-100 p-4">
            <PropertyImage
              src={mainImage}
              alt={property.name || 'Imagen de propiedad'}
              width={1200}
              height={600}
              className="max-w-full max-h-[500px] object-contain rounded-lg shadow-md"
            />
          </div>

          {/* Contenido */}
          <div className="p-6 md:p-8">
            <div className="flex justify-between items-start mb-6">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                {property.name}
              </h1>
              
              {/* Botones de acción */}
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowUpdateModal(true)}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Actualizar
                </button>
                <button
                  onClick={() => setShowDeleteModal(true)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Eliminar
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">📍 Ubicación</h3>
                <p className="text-gray-600 text-lg">{property.address}</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">💰 Precio</h3>
                <p className="text-3xl font-bold text-indigo-600">
                  ${property.price.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Características */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">             
              {property.year && (
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-indigo-600">{property.year}</div>
                  <div className="text-sm text-gray-600">Año</div>
                </div>
              )}
            </div>

            {/* Galería de imágenes */}
            {property.propertyImages && property.propertyImages.length > 1 && (
              <div>
                <h3 className="text-xl font-semibold text-gray-700 mb-6">📸 Galería de Imágenes</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {property.propertyImages.map((image, index) => (
                    <PropertyImage
                      key={index}
                      src={image.file}
                      alt={`Imagen ${index + 1} de ${property.name}`}
                      width={200}
                      height={150}
                      className="w-full h-32 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modales */}
      {showUpdateModal && property && (
        <UpdateProperty 
          property={property}
          onClose={() => setShowUpdateModal(false)}
          onUpdate={() => {
            setShowUpdateModal(false)
            // Recargar los datos
            window.location.reload()
          }}
        />
      )}

      {showDeleteModal && property && (
        <ConfirmationModal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDeleteProperty}
          title="Eliminar propiedad"
          message={`¿Estás seguro de que deseas eliminar la propiedad "${property.name}"? Esta acción no se puede deshacer.`}
          confirmText="Eliminar"
          cancelText="Cancelar"
          type="delete"
        />
      )}
    </div>
  )
}

export default Detail