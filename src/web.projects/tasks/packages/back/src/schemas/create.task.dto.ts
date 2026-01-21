import { object, string } from 'yup'

export const createTaskDTO = object({
  description: string().required(),
})
