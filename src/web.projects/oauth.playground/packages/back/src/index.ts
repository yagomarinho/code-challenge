import 'dotenv/config'

import express from 'express'
import cors from 'cors'
import helmet from 'helmet'

import { ProfileController } from './controllers/profile.controller'
import { AppContext } from './app.context'
import { UserRepository } from './repositories/user.repository'
import { UID } from './uid'
import { LoginController } from './controllers/login.controller'
import { FirebaseAuthProvider } from './providers/auth'
import { JWTSigner } from './providers/signer'
import { SessionRepository } from './repositories/session.repository'
import { Logger } from './logger'

const PORT = 3333
const app = express()

const uid = UID()
const auth = FirebaseAuthProvider()
const signer = JWTSigner({ secret: process.env.SIGNER_SECRET! })
const logger = Logger()

const userRepo = UserRepository({ uid })
const sessionRepo = SessionRepository({ uid })

const ctx: AppContext = {
  userRepo,
  sessionRepo,
  auth,
  signer,
  logger,
}

const loginController = LoginController(ctx)
const profileController = ProfileController(ctx)

app.use(cors())
app.use(helmet())
app.use(express.json())

app.post('/login', loginController.POST())
app.delete('/login', loginController.DELETE())
app.get('/login/active', loginController.GET())

app.get('/profile/me', profileController.GET())
app.patch('/profile/me/name', profileController.PATCH())

app.listen(PORT, () =>
  logger.log({
    type: 'info',
    payload: { message: `server started at port: ${PORT}` },
  }),
)
