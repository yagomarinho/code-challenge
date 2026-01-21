import { Request, Response } from 'express'
import { AppContext } from '../context'
import { toggleTaskUseCase } from '../use.cases/toggle.task'
import { toggleTaskDTO } from '../schemas/toogle.task.dto'
import { ValidationError } from 'yup'

export function ToggleTaskController({ taskRepo }: AppContext) {
  function PATCH() {
    return (req: Request, res: Response) => {
      try {
        const { id: task_id } = toggleTaskDTO.validateSync(req.params)

        const service = toggleTaskUseCase({ taskRepo })
        const task = service({ task_id })

        if (!task)
          return res
            .status(404)
            .json({ status: 'failed', message: 'Task Not Found' })

        return res.json({ task })
      } catch (err) {
        if (err instanceof ValidationError) {
          return res.status(400).json({
            status: 'failed',
            message: 'Invalid toggle task service dto',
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
    PATCH,
  }
}
