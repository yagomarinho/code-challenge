import { Request, Response } from 'express'
import { getUserProfileUseCase } from '../use.cases/get.user.profile'
import { AppContext } from '../app.context'
import { isDomainError } from '../errors/domain.error'
import { updateProfileNameDTO } from '../schemas/user'
import { updateProfileNameUseCase } from '../use.cases/update.profile.name'
import { ValidationError } from 'yup'

export function ProfileController(ctx: AppContext) {
  function GET() {
    return (req: Request, res: Response) => {
      const { id: user_id } = (req as any).user // extends types for better DX

      const service = getUserProfileUseCase(ctx)

      const profile = service({ user_id })

      if (isDomainError(profile))
        return res.status(400).json({ message: 'Invalid user id' })

      return res.json({ profile })
    }
  }

  function PATCH() {
    return (req: Request, res: Response) => {
      try {
        const { id: user_id } = (req as any).user // extends types for better DX
        const { name } = updateProfileNameDTO.validateSync(req.body)

        const service = updateProfileNameUseCase(ctx)

        const updatedProfile = service({ user_id, name })

        if (isDomainError(updatedProfile))
          return res.status(400).json({ message: 'Invalid user id' })

        return res.json({
          profile: updatedProfile,
        })
      } catch (err) {
        ctx.logger.log({
          type: 'error',
          payload: {
            location: 'profile.controller.patch',
            error: err,
          },
        })
        if (err instanceof ValidationError) {
          return res.status(400).json({
            status: 'failed',
            message: 'Invalid update profile name dto',
            errors: err.errors,
          })
        }

        return res
          .status(500)
          .json({ status: 'failed', message: 'Internal Server Error' })
      }
    }
  }

  return {
    GET,
    PATCH,
  }
}
