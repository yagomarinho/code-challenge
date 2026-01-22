/* eslint-disable no-console */
interface StructuredLog {
  type: 'info' | 'error'
  payload: any
}

export type Logger = ReturnType<typeof Logger>

export function Logger() {
  function log({ payload, type }: StructuredLog) {
    const now = new Date()
    const message = `[Log Type: ${type}][time: ${now.toLocaleString()}] | Payload - ${JSON.stringify(payload)}`
    if (type === 'info') return console.log(message)
    return console.error(message)
  }

  return {
    log,
  }
}
