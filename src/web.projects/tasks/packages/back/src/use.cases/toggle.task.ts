import { AppContext } from '../context'

interface Request {
  task_id: string
}

export function toggleTaskUseCase({ taskRepo }: AppContext) {
  return ({ task_id }: Request) => {
    let task = taskRepo.findById(task_id)

    if (!task) return

    task = taskRepo.updateTask({
      ...task,
      completed: !task.completed,
    })

    return task
  }
}
