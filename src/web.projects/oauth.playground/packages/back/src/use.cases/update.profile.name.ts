import { Profile } from '@oauth.playground/contracts'
import { AppContext } from '../app.context'
import { USER_ERRORS } from '../errors/user.errors'

interface Request {
  user_id: string
  name: string
}

export function updateProfileNameUseCase({ userRepo }: AppContext) {
  return (request: Request) => {
    const user = userRepo.findById(request.user_id)

    if (!user) return USER_ERRORS.USER_NOT_FOUND

    const updated = userRepo.updateUser({
      ...user,
      name: request.name,
    })

    const { id, name, email } = updated

    const profile: Profile = {
      id,
      name,
      email,
    }

    return profile
  }
}
