import { UID } from './uid'

export interface Task {
  id: string
  description: string
  completed: boolean
  created_at: Date
  updated_at: Date
}

export interface TaskRepository {
  findAll: () => Task[]
  findById: (id: string) => Task | undefined
  createTask: (data: { description: string }) => Task
  updateTask: (task: Task) => Task
}

export function TaskRepository({ uid }: { uid: UID }): TaskRepository {
  let repo: Task[] = []

  function findAll() {
    return repo
  }

  function findById(id: string) {
    return repo.find(task => task.id === id)
  }

  function createTask({ description }) {
    const now = new Date()
    const task: Task = {
      id: uid.generate(),
      description,
      completed: false,
      created_at: now,
      updated_at: now,
    }

    repo.push(task)

    return task
  }

  function updateTask({ id, description, completed }: Task) {
    const now = new Date()
    const task = findById(id)

    if (!task) throw new Error('Invalid Task Id')

    const updated = {
      ...task,
      description,
      completed,
      updated_at: now,
    }

    const i = repo.findIndex(t => t === task)

    const start = repo.slice(0, i)
    const end = repo.slice(i + 1)

    repo = start.concat(updated).concat(end)

    return updated
  }

  return {
    findAll,
    findById,
    createTask,
    updateTask,
  }
}
