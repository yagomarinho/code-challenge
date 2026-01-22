import { object, string } from 'yup'
import type { User as PrismaGeneratedUser, Profile } from '@prisma/client'
import type { Prisma } from './prisma.client'

interface Options {
  prisma: Prisma
}

export type User = PrismaGeneratedUser
export type CreateUserDTO = Pick<User, 'email' | 'name'> & {
  profile: Pick<Profile, 'occupation'>
}
export const createUserDTO = object({
  name: string().required(),
  email: string().email().required(),
  occupation: string().required(),
})

export function UserRepository({ prisma }: Options) {
  async function createUser({
    email,
    name,
    profile: { occupation },
  }: CreateUserDTO) {
    const [firstName, lastName] = name.split(' ')
    const user = await prisma.user.create({
      data: {
        email,
        name,
        profile: {
          create: {
            firstName,
            lastName,
            occupation,
          },
        },
      },
      include: {
        profile: true,
      },
    })

    return user
  }

  return {
    createUser,
  }
}
