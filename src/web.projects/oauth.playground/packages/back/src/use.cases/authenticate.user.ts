// O que precisamos fazer para logar o usuário?
// fluxo de oauth => validar o token, gerar um jwt e jwt refresh

import { SessionContext } from '@oauth.playground/contracts'
import { AppContext } from '../app.context'
import { LOGIN_ERRORS } from '../errors/login.error'

interface Request {
  idToken: string
}
export function authenticateUserUseCase({
  auth,
  signer,
  userRepo,
  sessionRepo,
}: AppContext) {
  return async ({ idToken }: Request) => {
    const externalUser = await auth.authenticate(idToken)

    if (!externalUser) return LOGIN_ERRORS.INVALID_ID_TOKEN

    let user = userRepo.findByEmail(externalUser.email)

    if (!user)
      user = userRepo.createUser({
        name: externalUser.name,
        email: externalUser.email,
        external_id: externalUser.id,
      })

    const refresh_token = signer.sign({
      subject: user.id,
      expiresIn: 24 * 60 * 60 * 1000, // 24 hours
    })

    const session = sessionRepo.createSession({
      user_id: user.id,
      refresh_token,
      provider: externalUser.provider,
    })

    const token = signer.sign({
      subject: session.id,
      expiresIn: 60 * 60 * 1000, // 1 hour
    })

    const sessionCtx: SessionContext = {
      refresh_token,
      token,
    }

    return sessionCtx
  }
}
