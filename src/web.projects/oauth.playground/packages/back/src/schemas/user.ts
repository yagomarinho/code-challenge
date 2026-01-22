import { object, string } from 'yup'

export interface User {
  id: string
  name: string
  email: string
  external_id: string
  created_at: Date
  updated_at: Date
}

export const updateProfileNameDTO = object({
  name: string().required(),
})
