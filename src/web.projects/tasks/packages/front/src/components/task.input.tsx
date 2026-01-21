import { useState } from 'react'
import { useTask } from '../hooks/task.context'

export const TaskInput = () => {
  const [description, setDescription] = useState('')
  const { addTask } = useTask()

  function handleAddTask() {
    addTask({ description })
    setDescription('')
  }

  return (
    <div className="flex flex-row items-center justify-center gap-2">
      <input
        className="bg-transparent rounded-sm border border-[#000000]/15 px-4 py-2"
        placeholder="Enter new task"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <button
        onClick={handleAddTask}
        className="flex items-center justify-center px-8 py-2 bg-blue-600 hover:bg-blue-800 text-white text-sm font-medium font-sans rounded-sm"
      >
        Add
      </button>
    </div>
  )
}
