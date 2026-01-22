import { AppContext } from '../app.context'

interface Request {
  session_id: string
}
export function revokeSessionUseCase({ sessionRepo }: AppContext) {
  return ({ session_id }: Request) => {
    sessionRepo.removeSession({ session_id })
  }
}
