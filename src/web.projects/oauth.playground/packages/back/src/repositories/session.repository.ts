import { AcceptedProviders, Session } from '../schemas/session'
import { UID } from '../uid'

export type SessionRepository = ReturnType<typeof SessionRepository>

export function SessionRepository({ uid }: { uid: UID }) {
  let repo: Session[] = []

  function findById(id: string) {
    return repo.find(Session => Session.id === id)
  }

  function createSession({
    user_id,
    refresh_token,
    provider,
  }: {
    user_id: string
    refresh_token: string
    provider: AcceptedProviders
  }) {
    const now = new Date()

    const Session: Session = {
      id: uid.generate(),
      user_id,
      refresh_token,
      provider,
      created_at: now,
      updated_at: now,
    }

    repo.push(Session)

    return Session
  }

  function removeSession({ session_id }) {
    repo = repo.filter(session => session.id !== session_id)
  }

  return {
    findById,
    createSession,
    removeSession,
  }
}
