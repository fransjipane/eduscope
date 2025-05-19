export type User = {
  id?: number,
  firstName?: string,
  lastName?: string,
  password?: string
  email?: string,
  role?: "writer" | "admin",
}

export interface ServerError {
  status: number,
  message: string,
}

export const emailRegex = /^\S+@\S+\.\S+$/
