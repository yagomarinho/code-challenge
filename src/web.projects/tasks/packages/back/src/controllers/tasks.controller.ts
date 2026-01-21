import { Request, Response } from 'express'
import { showTaskUseCase } from '../use.cases/show.tasks'
import { AppContext } from '../context'

export function TasksController({ taskRepo }: AppContext) {
  function GET() {
    return (_: Request, res: Response) => {
      const service = showTaskUseCase({ taskRepo })
      const tasks = service()

      return res.json({
        tasks,
      })
    }
  }

  return {
    GET,
  }
}
