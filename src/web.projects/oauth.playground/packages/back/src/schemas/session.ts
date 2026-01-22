import { object, string } from 'yup'

export type AcceptedProviders = 'github' | 'google'

export interface Session {
  id: string
  refresh_token: string
  user_id: string
  provider: AcceptedProviders
  created_at: Date
  updated_at: Date
}

export const createSessionDTO = object({
  idToken: string().required(),
})
