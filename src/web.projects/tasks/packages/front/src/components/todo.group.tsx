import { useTask } from '../hooks/task.context'
import { ToDoItem } from './todo.item'

export const ToDoGroup = () => {
  const { tasks } = useTask()

  return (
    <section className="flex flex-col gap-4 p-8">
      {tasks.map(task => (
        <ToDoItem key={task.id} {...task} />
      ))}
    </section>
  )
}
