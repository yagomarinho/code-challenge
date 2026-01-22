import { Profile } from '@oauth.playground/contracts'
import { AppContext } from '../app.context'
import { USER_ERRORS } from '../errors/user.errors'

interface Request {
  user_id: string
}

export function getUserProfileUseCase({ userRepo }: AppContext) {
  return ({ user_id }: Request) => {
    const user = userRepo.findById(user_id)

    if (!user) return USER_ERRORS.USER_NOT_FOUND

    const { id, name, email } = user

    const profile: Profile = {
      id,
      name,
      email,
    }

    return profile
  }
}
