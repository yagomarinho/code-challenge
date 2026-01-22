import { Request, Response } from 'express'
import { revokeSessionUseCase } from '../use.cases/revoke.session'
import { AppContext } from '../app.context'
import { createSessionDTO } from '../schemas/session'
import { ValidationError } from 'yup'
import { authenticateUserUseCase } from '../use.cases/authenticate.user'
import { isDomainError } from '../errors/domain.error'
import { showActiveSessionUseCase } from '../use.cases/show.active.session'

export function LoginController(ctx: AppContext) {
  function GET() {
    return (req: Request, res: Response) => {
      const { id: session_id } = (req as any).session

      const service = showActiveSessionUseCase(ctx)

      const session = service({ session_id })

      if (isDomainError(session))
        return res.status(401).json({
          status: 'failed',
          message: 'Unauthorized Access',
        })

      return res.json({ session })
    }
  }

  function POST() {
    return async (req: Request, res: Response) => {
      try {
        const { idToken } = createSessionDTO.validateSync(req.body)

        const service = authenticateUserUseCase(ctx)

        const sessionCtx = await service({ idToken })
        if (isDomainError(sessionCtx))
          return res.status(401).json({
            status: 'failed',
            message: 'Unauthorized Access',
          })

        return res.json(sessionCtx)
      } catch (err) {
        ctx.logger.log({
          type: 'error',
          payload: {
            location: 'login.controller.post',
            error: err,
          },
        })
        if (err instanceof ValidationError) {
          return res.status(400).json({
            status: 'failed',
            message: 'Invalid create session dto',
            errors: err.errors,
          })
        }

        return res
          .status(500)
          .json({ status: 'failed', message: 'Internal Server Error' })
      }
    }
  }

  function DELETE() {
    return (req: Request, res: Response) => {
      const { id: session_id } = (req as any).session

      const service = revokeSessionUseCase(ctx)

      service({ session_id })

      return res.status(203).json({
        status: 'sucessfull',
        message: 'session revoked',
      })
    }
  }

  return {
    GET,
    POST,
    DELETE,
  }
}
