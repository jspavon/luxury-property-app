// src/components/FilterDropdown/index.tsx
'use client'

import { useState } from 'react'
import { Property, PropertyFilters } from '../../types'

interface FilterDropdownProps {
  properties: Property[]
  onFilter: (filters: PropertyFilters) => void
  onReset: () => void
  loading?: boolean
  currentFilters?: PropertyFilters // Para mostrar los filtros actuales
}

const FilterDropdown = ({ 
  properties, 
  onFilter, 
  onReset, 
  loading = false, 
  currentFilters = {} 
}: FilterDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [filters, setFilters] = useState<PropertyFilters>({
    name: currentFilters.name || '',
    address: currentFilters.address || '',
    minPrice: currentFilters.minPrice !== undefined ? currentFilters.minPrice : 0,
    maxPrice: currentFilters.maxPrice !== undefined ? currentFilters.maxPrice : 0
  })

  // Obtener nombres y direcciones únicos de las propiedades
  const uniqueNames = Array.from(new Set(properties.map(p => p.name).filter(Boolean)))
  const uniqueAddresses = Array.from(new Set(properties.map(p => p.address).filter(Boolean)))

  const handleFilterChange = (key: keyof PropertyFilters, value: string) => {
    setFilters(prev => ({ 
      ...prev, 
      [key]: key === 'minPrice' || key === 'maxPrice' ? value : value 
    }))
  }

  const handleApplyFilters = () => {
    const filterParams: PropertyFilters = {
      name: filters.name || undefined,
      address: filters.address || undefined,
      minPrice: filters.minPrice ? Math.max(0, Number(filters.minPrice)) : undefined,
      maxPrice: filters.maxPrice ? Math.max(0, Number(filters.maxPrice)) : undefined
    }
    onFilter(filterParams)
  }

  const handleResetFilters = () => {
    setFilters({
      name: '',
      address: '',
      minPrice: 0,
      maxPrice: 0
    })
    onReset()
    setIsOpen(false)
  }

  // Contar filtros activos
  const activeFiltersCount = Object.values(filters).filter(
    value => value !== '' && value !== undefined
  ).length

  return (
    <div className="relative inline-block text-left">
      {/* Botón del dropdown */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex justify-center items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        disabled={loading}
      >
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
        Filtrar
        {activeFiltersCount > 0 && (
          <span className="ml-2 bg-white text-indigo-600 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
            {activeFiltersCount}
          </span>
        )}
        {loading && (
          <svg className="w-4 h-4 ml-2 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        )}
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg z-10 border border-gray-200">
          <div className="p-4">
            {/* Filtro por Nombre */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre de la propiedad
              </label>
              <select
                value={filters.name || ''}
                onChange={(e) => handleFilterChange('name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900"
                disabled={loading}
              >
                <option value="">Todos los nombres</option>
                {uniqueNames.map(name => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </div>

            {/* Filtro por Dirección */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Dirección
              </label>
              <select
                value={filters.address || ''}
                onChange={(e) => handleFilterChange('address', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900"
                disabled={loading}
              >
                <option value="">Todas las direcciones</option>
                {uniqueAddresses.map(address => (
                  <option key={address} value={address}>{address}</option>
                ))}
              </select>
            </div>

            {/* Filtro por Rango de Precios */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rango de Precios
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Precio Mínimo</label>
                  <input
                    type="number"
                    min="0"
                    value={filters.minPrice || ''}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (value === '' || parseInt(value) >= 0) {
                        handleFilterChange('minPrice', value);
                      }
                    }}
                    placeholder="Mínimo"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900"
                    disabled={loading}
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Precio Máximo</label>
                  <input
                    type="number"
                    min="0"
                    value={filters.maxPrice || ''}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (value === '' || parseInt(value) >= 0) {
                        handleFilterChange('maxPrice', value);
                      }
                    }}
                    placeholder="Máximo"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900"
                    disabled={loading}
                  />
                </div>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex justify-between space-x-2">
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-md"
                disabled={loading}
              >
                Limpiar
              </button>
              <button
                onClick={handleApplyFilters}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                disabled={loading}
              >
                {loading ? 'Aplicando...' : 'Aplicar Filtros'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Overlay para cerrar al hacer clic fuera */}
      {isOpen && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  )
}

export default FilterDropdown