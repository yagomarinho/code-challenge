import { AppContext } from '../app.context'
import { LOGIN_ERRORS } from '../errors/login.error'

interface Request {
  session_id: string
}
export function showActiveSessionUseCase({ sessionRepo }: AppContext) {
  return ({ session_id }: Request) => {
    const session = sessionRepo.findById(session_id)

    if (!session) return LOGIN_ERRORS.INVALID_SESSION_ID

    return session
  }
}
