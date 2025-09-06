// src/components/PropertyList/index.tsx
'use client'

import { useState, useEffect } from 'react'
import { useAppSelector } from '../../hooks/useAppSelector'
import { api } from '../../services/api'
import Link from 'next/link'
import { Property, PropertyFilters } from '../../types'
import PropertyImage from '../propertyImage'
import Header from '../header'
import FilterDropdown from '../filterProperty'

const PropertyList = () => {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [filterLoading, setFilterLoading] = useState(false)
  const [error, setError] = useState('')
  const [currentFilters, setCurrentFilters] = useState<PropertyFilters>({})
  const { token } = useAppSelector((state) => state.auth)

  // Función para cargar propiedades
  const fetchProperties = async (filters?: PropertyFilters) => {
    if (!token) return

    const isLoading = !!filters
    if (isLoading) {
      setFilterLoading(true)
    } else {
      setLoading(true)
    }

    try {
      // Llamar a la API con los filtros
      const resp = await api.getProperties(
        1, 
        100, 
        filters || {},
        token
      )

      if (!resp.status) {
        setError('Error al cargar las propiedades')
        return          
      }

      setProperties(resp.data)
      
      if (filters) {
        setCurrentFilters(filters)
      } else {
        setCurrentFilters({})
      }
    } catch (err) {
      setError('Error al cargar las propiedades')
      console.error('Error fetching properties:', err)
    } finally {
      setLoading(false)
      setFilterLoading(false)
    }
  }

  // Cargar propiedades iniciales
  useEffect(() => {
    fetchProperties()
  }, [token])

  const handleFilter = (filters: PropertyFilters) => {
    fetchProperties(filters)
  }

  const handleResetFilters = () => {
    fetchProperties() // Sin filtros
  }

  // Verificar si hay filtros activos
  const hasActiveFilters = Object.values(currentFilters).some(
    value => value !== undefined && value !== '' && value !== null
  )

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      </div>
    )
  }

  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Lista de Propiedades</h1>
          <div className="flex items-center space-x-4">
            {hasActiveFilters && (
              <span className="text-sm text-gray-600">
                Filtros aplicados
              </span>
            )}
            <FilterDropdown 
              properties={properties}
              onFilter={handleFilter}
              onReset={handleResetFilters}
              loading={filterLoading}
              currentFilters={currentFilters}
            />
          </div>
        </div>

        {/* Mostrar filtros activos */}
        {hasActiveFilters && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-blue-800">Filtros aplicados:</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {currentFilters.name && (
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                      Nombre: {currentFilters.name}
                    </span>
                  )}
                  {currentFilters.address && (
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                      Dirección: {currentFilters.address}
                    </span>
                  )}
                  {currentFilters.minPrice !== undefined && (
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                      Precio mínimo: ${currentFilters.minPrice.toLocaleString()}
                    </span>
                  )}
                  {currentFilters.maxPrice !== undefined && (
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                      Precio máximo: ${currentFilters.maxPrice.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={handleResetFilters}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                Limpiar todos
              </button>
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => {
            const mainImage = property.propertyImages?.[0]?.file || 'https://img.jamesedition.com/listing_images/2025/05/23/12/04/27/ef82217e-f729-4517-bb41-d8f75895029d/je/2200xxs.jpg'
            const altText = property.name || 'Imagen de propiedad'

            return (
              <Link 
                key={property.id} 
                href={`/properties/${property.id}`}
                className="block transition-transform hover:scale-105"
              >
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <PropertyImage
                    src={mainImage}
                    alt={altText}
                    width={400}
                    height={250}
                    className="w-full h-48 object-cover"
                  />
                  
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                      {property.name}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">{property.address}</p>
                    <p className="text-2xl font-bold text-indigo-600">
                      ${property.price.toLocaleString()}
                    </p>
                    
                    {property.propertyImages && property.propertyImages.length > 0 && (
                      <p className="text-sm text-gray-500 mt-2">
                        {property.propertyImages.length} imagen{property.propertyImages.length !== 1 ? 'es' : ''}
                      </p>
                    )}
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {properties.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {hasActiveFilters 
                ? 'No se encontraron propiedades con los filtros aplicados' 
                : 'No hay propiedades disponibles'
              }
            </p>
            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Mostrar todas las propiedades
              </button>
            )}
          </div>
        )}

        {filterLoading && (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            <span className="ml-2 text-gray-600">Aplicando filtros...</span>
          </div>
        )}
      </div>    
    </>
  )
}

export default PropertyList