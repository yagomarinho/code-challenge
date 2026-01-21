import { Request, Response } from 'express'
import { AppContext } from '../context'
import { addTaskUseCase } from '../use.cases/add.task'
import { createTaskDTO } from '../schemas/create.task.dto'
import { ValidationError } from 'yup'

export function TaskController({ taskRepo }: AppContext) {
  function POST() {
    return (req: Request, res: Response) => {
      try {
        const { description } = createTaskDTO.validateSync(req.body)

        const service = addTaskUseCase({ taskRepo })
        const task = service({ description })

        return res.json({ task })
      } catch (err) {
        if (err instanceof ValidationError) {
          return res.status(400).json({
            status: 'failed',
            message: 'Invalid create task service dto',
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
    POST,
  }
}
