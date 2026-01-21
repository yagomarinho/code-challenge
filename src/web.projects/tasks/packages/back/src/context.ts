import { TaskRepository } from './repository'

export interface AppContext {
  taskRepo: TaskRepository
}
