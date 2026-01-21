import type { AddTaskDTO, Task, ToggleTaskDTO } from '@tasks/contracts'
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from 'react'
import { ApiServices } from '../api.services'

interface TaskContext {
  addTask: (dto: AddTaskDTO) => void
  toggleTask: (dto: ToggleTaskDTO) => void
  tasks: Task[]
}

const tasksServices = ApiServices()
export const TaskContext = createContext<TaskContext>({} as TaskContext)

export const TaskProvider = ({ children }: PropsWithChildren<{}>) => {
  const [tasks, setTasks] = useState<Task[]>([])

  const addTask: TaskContext['addTask'] = ({ description }) => {
    tasksServices.addTask({ description }).then(task => {
      setTasks(prev => prev.concat(task))
    })
  }

  const toggleTask: TaskContext['toggleTask'] = ({ task_id }) => {
    tasksServices.toggleTask({ task_id }).then(task => {
      // Manter a ordem das tasks importa
      setTasks(prev => {
        const i = prev.findIndex(t => t.id === task_id)

        const start = prev.slice(0, i)
        const end = prev.slice(i + 1)

        return start.concat(task).concat(end)
      })
    })
  }

  useEffect(() => {
    tasksServices.showTasks().then(list => setTasks(list))
  }, [])

  return (
    <TaskContext.Provider value={{ addTask, toggleTask, tasks }}>
      {children}
    </TaskContext.Provider>
  )
}

export const useTask = () => useContext(TaskContext)
