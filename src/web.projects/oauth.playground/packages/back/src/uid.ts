export interface UID {
  generate(): string
}

export function UID(): UID {
  let n = 0

  function generate() {
    return (n++).toString()
  }

  return {
    generate,
  }
}
