import { Logger } from './logger'
import { Auth } from './providers/auth'
import { Signer } from './providers/signer'
import { SessionRepository } from './repositories/session.repository'
import { UserRepository } from './repositories/user.repository'

export interface AppContext {
  userRepo: UserRepository
  sessionRepo: SessionRepository
  auth: Auth
  signer: Signer
  logger: Logger
}
