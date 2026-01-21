import { TaskInput } from './components/task.input'
import { ToDoGroup } from './components/todo.group'
import { TaskProvider } from './hooks/task.context'

export const App = () => (
  <section className="flex flex-col items-center gap-8 py-16 w-full">
    <header className="flex flex-col items-center text-center">
      <h1 className="font-semibold font-sans text-4xl">Task Manager</h1>
      <span data-subtitle className="font-medium font-sans text-xl">
        Simple task tracking application
      </span>
    </header>
    <main>
      <TaskProvider>
        <section>
          <TaskInput />
        </section>
        <div data-separator />
        <section>
          <ToDoGroup />
        </section>
      </TaskProvider>
    </main>
  </section>
)
