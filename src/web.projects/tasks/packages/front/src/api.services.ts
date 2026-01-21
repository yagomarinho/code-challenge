import type { AddTaskDTO, Task, ToggleTaskDTO } from '@tasks/contracts'

export function ApiServices() {
  const baseURL = 'http://localhost:3333'

  async function addTask({ description }: AddTaskDTO): Promise<Task> {
    // POST /task
    const headers = new Headers()
    headers.set('Content-Type', 'application/json')

    const url = `${baseURL}/task`
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify({ description }),
    })

    const body = await response.json()
    if (response.status !== 200) throw new Error(body.message)

    return body.task
  }

  async function showTasks(): Promise<Task[]> {
    // GET /tasks
    const url = `${baseURL}/tasks`
    const response = await fetch(url)

    const body = await response.json()
    if (response.status !== 200) throw new Error(body.message)

    return body.tasks
  }

  async function toggleTask({ task_id }: ToggleTaskDTO): Promise<Task> {
    // PATCH /task/:id/toggle
    const url = `${baseURL}/task/${task_id}/toggle`
    const response = await fetch(url, {
      method: 'PATCH',
    })

    const body = await response.json()
    if (response.status !== 200) throw new Error(body.message)

    return body.task
  }

  return {
    addTask,
    showTasks,
    toggleTask,
  }
}
