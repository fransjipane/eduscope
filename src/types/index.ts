export type User = {
  id?: number,
  first_name?: string,
  last_name?: string,
  email?: string,
  role?: "writer" | "admin",
}

export interface ServerError {
  status: number,
  message: string,
}

export const emailRegex = /^\S+@\S+\.\S+$/
export const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp']
