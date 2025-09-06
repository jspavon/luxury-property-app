import { IPropertyCreate, IPropertyImage, IPropertyUpdate, IResponse, LoginCredentials, LoginResponse, Property, PropertyFilters, UserToken } from '../types'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5091/api/'

export const api = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    })
    if (!response.ok) {
      throw new Error('Login failed')
    }
    
    return response.json()
  },

  async getProperties(page: number, limit: number, filters: PropertyFilters = {}, token: string)
  : Promise<IResponse<Property[]>> {
    
    const queryParams = new URLSearchParams();
    queryParams.append('page', page.toString());
    queryParams.append('limit', limit.toString());
    
    // Agregar filtros
    if (filters.name) queryParams.append('name', filters.name);
    if (filters.address) queryParams.append('address', filters.address);
    if (filters.minPrice !== undefined) queryParams.append('minPrice', filters.minPrice.toString());
    if (filters.maxPrice !== undefined) queryParams.append('maxPrice', filters.maxPrice.toString());
    
    const response = await fetch(`${API_BASE_URL}Property/${page}/${limit}?${queryParams.toString()}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
    
    if (!response.ok) {
      throw new Error('Failed to fetch properties')
    }
    
    return response.json()
  },

  async getPropertyDetail(id: string, token: string): Promise<IResponse<Property>> {
    const cleanId = id.includes('?') ? id.split('?')[0] : id


    const response = await fetch(`${API_BASE_URL}Property/${cleanId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
    
    if (!response.ok) {
      throw new Error('Failed to fetch property detail')
    }
    
    return response.json()
  },

  async verifyToken(token: string): Promise<boolean> {
    const response = await fetch(`${API_BASE_URL}/auth/verify`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
    
    return response.ok
  },

  async getToken(userToken: UserToken): Promise<IResponse<string>> {
    const response = await fetch(`${API_BASE_URL}JWT/GenerateToken`, {
      method: 'POST',
      headers:{
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userToken),
    })

    if (!response.ok) {
      throw new Error('Login failed')
    }
    
    const responseData = await response.json()

    const formattedResponse: IResponse<string> = {
      status: responseData.status,
      message: responseData.message,
      data: responseData.data,
      httpStatusCode: response.status || 200,
    }

    return formattedResponse;
    //Aca va mi respuesta del tipo IResponse<string> 
  },

  async createProperty(propertyData: IPropertyCreate, token: string): Promise<IResponse<string>> {
    const response = await fetch(`${API_BASE_URL}Property`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(propertyData),
    })
    
    if (!response.ok) {
      throw new Error('Failed to create property')
    }
    
    return response.json()
  },

  
  updateProperty: async (propertyData: IPropertyUpdate, token: string): Promise<IResponse<boolean>> => {
    const response = await fetch(`${API_BASE_URL}Property/${propertyData.id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(propertyData),
    });
    
    if (!response.ok) {
      throw new Error('Error al actualizar la propiedad');
    }
    
    return await response.json();
  },
  
  deleteProperty: async (propertyId: string, token: string): Promise<IResponse<boolean>> => {
      const response = await fetch(`${API_BASE_URL}Property/${propertyId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (!response.ok) {
        throw new Error('Error al eliminar la propiedad');
      }
      
      return await response.json();
    }

  }


