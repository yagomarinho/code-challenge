/* eslint-disable no-console */
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { TaskRepository } from './repository'
import { UID } from './uid'

import { AppContext } from './context'
import { TaskController } from './controllers/task.controller'
import { TasksController } from './controllers/tasks.controller'
import { ToggleTaskController } from './controllers/toggle.task.controller'

const PORT = 3333
const app = express()

const uid = UID()
const taskRepo = TaskRepository({ uid })

const ctx: AppContext = {
  taskRepo,
}

const taskController = TaskController(ctx)
const tasksController = TasksController(ctx)
const toggleTaskController = ToggleTaskController(ctx)

app.use(cors())
app.use(helmet())
app.use(express.json())

app.get('/tasks', tasksController.GET())
app.post('/task', taskController.POST())
app.patch('/task/:id/toggle', toggleTaskController.PATCH())

app.listen(PORT, () => console.log(`server listen at port: ${PORT}`))
