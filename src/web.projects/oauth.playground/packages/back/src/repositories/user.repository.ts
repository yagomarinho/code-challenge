import { User } from '../schemas/user'
import { UID } from '../uid'

export type UserRepository = ReturnType<typeof UserRepository>

export function UserRepository({ uid }: { uid: UID }) {
  let repo: User[] = []

  function findById(id: string) {
    return repo.find(user => user.id === id)
  }

  function findByEmail(email: string) {
    return repo.find(user => user.email === email)
  }

  function createUser({
    name,
    email,
    external_id,
  }: {
    name: string
    email: string
    external_id: string
  }) {
    const now = new Date()

    const user: User = {
      id: uid.generate(),
      email,
      name,
      external_id,
      created_at: now,
      updated_at: now,
    }

    repo.push(user)

    return user
  }

  function updateUser({ id, name }: User) {
    const user = findById(id)

    if (!user) throw new Error('Invalid user id')

    const updated: User = {
      ...user,
      name,
      updated_at: new Date(),
    }

    const i = repo.findIndex(u => u === user)
    const start = repo.slice(0, i)
    const end = repo.slice(i + 1)

    repo = start.concat(updated).concat(end)

    return updated
  }

  return {
    findById,
    findByEmail,
    createUser,
    updateUser,
  }
}
