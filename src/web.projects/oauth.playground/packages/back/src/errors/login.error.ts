import { DomainError } from './domain.error'

export const LOGIN_ERRORS = {
  INVALID_ID_TOKEN: DomainError('Invalid Id Token'),
  INVALID_SESSION_ID: DomainError('Invalid Session Id'),
}
