import { AppContext } from '../context'

export function showTaskUseCase({ taskRepo }: AppContext) {
  return () => {
    const tasks = taskRepo.findAll()

    return tasks
  }
}
