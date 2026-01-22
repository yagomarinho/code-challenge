import 'dotenv/config'

import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { Logger } from './logger'

import { createUserDTO, UserRepository } from './user.repository'
import { ValidationError } from 'yup'
import { prisma } from './prisma.client'

const PORT = process.env.PORT || 3333

const logger = Logger()
const userRepo = UserRepository({ prisma })
const app = express()

const corsConfig = {
  origin: '*',
}

app.use(cors(corsConfig))
app.use(helmet({ hidePoweredBy: true }))
app.use(express.json())

app.post('/user', async (req, res) => {
  try {
    const { name, email, occupation } = createUserDTO.validateSync(req.body, {
      abortEarly: false,
    })

    const user = await userRepo.createUser({
      name,
      email,
      profile: { occupation },
    })

    return res.json({
      user,
    })
  } catch (err: any) {
    if (err instanceof ValidationError) {
      return res.status(400).json({
        message: 'Invalid request data',
        reason: err.errors,
      })
    }

    logger.log({
      type: 'error',
      payload: {
        location: 'user.controller',
        reason: err.message,
      },
    })

    return res.status(500).json({
      message: 'Internal server error',
    })
  }
})

// Esconde utilização de expressJS
app.use((_, res) =>
  res.status(400).json({
    status: 'Failed',
    code: 400,
    reason: 'Request not handled',
  }),
)

app.listen(PORT, () =>
  logger.log({
    type: 'info',
    payload: {
      location: 'start server in ./src/index.ts',
      state: 'initializing app',
      app_type: 'expressJS',
      port: PORT,
      message: `Server Start Running At Port: ${PORT}`,
    },
  }),
)
