type DebounceableFunction = (...args: readonly unknown[]) => void

export function debounce<T extends DebounceableFunction>(fn: T, wait = 100) {
  let timer: ReturnType<typeof setTimeout> | undefined

  return (...args: Parameters<T>) => {
    if (timer !== undefined) {
      clearTimeout(timer)
    }

    timer = setTimeout(() => {
      fn(...args)
    }, wait)
  }
}