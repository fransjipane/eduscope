export type User = {
  id: number
  first_name: string
  last_name: string
  email: string
  role: 'writer' | 'admin'
}

export type ApiResponse<T> = {
  data: T
}

export interface ErrorResponse {
  response: {
    data: {
      message: string
    }
  }
}

export interface Category {
  id?: number
  weight: number
  title: string
}

export type CategoryInput = {
  id?: number
  weight?: number
  title?: string
}

export interface Link {
  url: string
  text: string
}

export interface Section {
  order: number
  text: string
}

export interface Newsitem {
  id: number
  status: 'SENT' | 'DECLINED' | 'DRAFT' | 'READY'
  writer?: User
  title: string
  sections: Section[]
  links?: Link[]
  category: Category
  updated_at: string
  image_url?: string
  image_alt: string
  admin_comment?: string
}

export type NewsitemInput = {
  id?: number
  title: string
  category_id: number
  sections: Section[]
  links: Link[]
  image_url?: File
  image_alt: string
}

export interface Newsletter {
  id: number
  categories: Category[]
  status: 'DRAFT' | 'DECLINED' | 'READY'
  send_at: string
}

export interface NewsletterInput {
  id?: number
  categories?: number[]
  status?: 'DRAFT' | 'DECLINED' | 'READY'
  send_at?: string
}

export interface ServerError {
  status: number
  message: string
}

export const emailRegex = /^\S+@\S+\.\S+$/
export const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp']
