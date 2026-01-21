import { AppContext } from '../context'

interface Request {
  description: string
}

export function addTaskUseCase({ taskRepo }: AppContext) {
  return ({ description }: Request) => {
    const task = taskRepo.createTask({ description })

    return task
  }
}
