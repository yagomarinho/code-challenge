export function DomainError(message: string) {
  return {
    _tag: 'domain.error',
    message,
  }
}

export function isDomainError(
  err: unknown,
): err is ReturnType<typeof DomainError> {
  return (
    typeof err === 'object' &&
    err !== null &&
    '_tag' in err &&
    err._tag === 'domain.error'
  )
}
