import { object, string } from 'yup'

export const toggleTaskDTO = object({
  id: string().required(),
})
