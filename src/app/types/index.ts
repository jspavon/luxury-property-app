export interface User {
  id: number
  email: string
  name: string
}

export interface Property {
      id: string,
      name: string,
      address: string,
      price: number,
      codeInternal: number,
      year: number,
      idOwner: string,
      creationDate: string,
      creationUser: string,
      deleted: boolean,
      propertyImages: IPropertyImage[]
}

export interface AuthState {
  token: string | null
  isAuthenticated: boolean
  user: User | null,
   _initialized: false 
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface UserToken{
  username: string,
  password: string
}

export interface LoginResponse {
  token: string
  user: User
}

export interface IResponse<T>{
  data: T,
  httpStatusCode: number,
  message: string,
  status: boolean

}

export interface IPropertyImage{
    idProperty : string,
    file : string,
    enabled : boolean,
    creationDate : string,
    reationUser : string,
    deleted : boolean
}

export interface IPropertyCreate{
  name: string,
  address: string,
  price: number,
  codeInternal: number,
  year: number,
  idOwner: string
}

export interface IPropertyUpdate extends IPropertyCreate{
  id: string
}

export interface PropertyFilters {
  name?: string;
  address?: string;
  minPrice?: number;
  maxPrice?: number;
}