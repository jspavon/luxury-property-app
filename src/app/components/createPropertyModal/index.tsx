'use client'

import { useState } from 'react'
import { useAppSelector } from '../../hooks/useAppSelector'
import { api } from '../../services/api'

interface CreatePropertyModalProps {
  isOpen: boolean
  onClose: () => void
}

const CreatePropertyModal = ({ isOpen, onClose }: CreatePropertyModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    price: '',
    codeInternal: '',
    year: '',
    idOwner: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { token } = useAppSelector((state) => state.auth)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const propertyData = {
        name: formData.name,
        address: formData.address,
        price: Number(formData.price),
        codeInternal: Number(formData.codeInternal),
        year: Number(formData.year),
        idOwner: formData.idOwner
      }

      await api.createProperty(propertyData, token as string)
      
      // Cerrar modal y resetear form
      onClose()
      setFormData({
        name: '',
        address: '',
        price: '',
        codeInternal: '',
        year: '',
        idOwner: ''
      })
      
      // Recargar la página para ver la nueva propiedad
      window.location.reload()
      
    } catch (err) {
      setError('Error al crear la propiedad. Intenta nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-1/2 lg:w-1/3 shadow-lg rounded-md bg-white">
        {/* Modal header */}
        <div className="flex justify-between items-center pb-3">
          <h3 className="text-xl font-semibold text-gray-900">Crear Nueva Propiedad</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Error message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Nombre *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700">
              Dirección *
            </label>
            <input
              type="text"
              id="address"
              name="address"
              required
              value={formData.address}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700">
              Precio *
            </label>
            <input
              type="number"
              id="price"
              name="price"
              required
              min="0"
              value={formData.price}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="codeInternal" className="block text-sm font-medium text-gray-700">
              Código Interno *
            </label>
            <input
              type="number"
              id="codeInternal"
              name="codeInternal"
              required
              min="0"
              value={formData.codeInternal}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="year" className="block text-sm font-medium text-gray-700">
              Año *
            </label>
            <input
              type="number"
              id="year"
              name="year"
              required
              min="1900"
              max="2100"
              value={formData.year}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="idOwner" className="block text-sm font-medium text-gray-700">
              ID del Propietario *
            </label>
            <input
              type="text"
              id="idOwner"
              name="idOwner"
              required
              value={formData.idOwner}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Creando...' : 'Crear Propiedad'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreatePropertyModal