/* eslint-disable no-console */
export interface StructuredLogData {
  type: 'info' | 'error'
  payload: any
}

export type Logger = ReturnType<typeof Logger>

export function Logger() {
  function log({ type, payload }: StructuredLogData) {
    const now = new Date()
    const message = `[type: ${type}][time: ${now.toLocaleString()}][data: ${JSON.stringify(payload)}]`

    if (type === 'info') return console.log(message)

    return console.error(message)
  }

  return {
    log,
  }
}
