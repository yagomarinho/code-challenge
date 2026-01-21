import type { Task } from '@tasks/contracts'
import { useTask } from '../hooks/task.context'

export const ToDoItem = ({ id, description, completed }: Task) => {
  const { toggleTask } = useTask()

  return (
    <div className="flex flex-row gap-2 items-center font-sans ">
      <input
        id={id}
        type="checkbox"
        checked={completed}
        onChange={() => toggleTask({ task_id: id })}
      />
      <label htmlFor={id}>{description}</label>
    </div>
  )
}
