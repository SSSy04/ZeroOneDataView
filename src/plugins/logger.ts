import type { LogLevel } from '../types/dashboard'

const LOG_PREFIX = 'ZeroOneDataView'

let hooksInstalled = false

function serializeValue(value: unknown): unknown {
  if (value instanceof Error) {
    return {
      name: value.name,
      message: value.message,
      stack: value.stack,
    }
  }

  if (Array.isArray(value)) {
    return value.map((item) => serializeValue(item))
  }

  if (value !== null && typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>).map(([key, item]) => [
      key,
      serializeValue(item),
    ])
    return Object.fromEntries(entries)
  }

  return value
}

function emit(level: LogLevel, scope: string, message: string, payload?: unknown) {
  const record = {
    timestamp: new Date().toISOString(),
    level,
    scope,
    message,
    payload: payload === undefined ? undefined : serializeValue(payload),
  }

  const writer = level === 'ERROR' ? console.error : level === 'WARN' ? console.warn : console.info
  writer(`[${LOG_PREFIX}]`, record)
}

export function createScopedLogger(scope: string) {
  return {
    info(message: string, payload?: unknown) {
      emit('INFO', scope, message, payload)
    },
    warn(message: string, payload?: unknown) {
      emit('WARN', scope, message, payload)
    },
    error(message: string, payload?: unknown) {
      emit('ERROR', scope, message, payload)
    },
  }
}

export const logger = createScopedLogger('root')

export function installGlobalLoggerHooks() {
  if (hooksInstalled || typeof window === 'undefined') {
    return
  }

  hooksInstalled = true

  window.addEventListener('error', (event) => {
    logger.error('Uncaught runtime error', {
      filename: event.filename,
      lineno: event.lineno,
      colno: event.colno,
      error: event.error,
      message: event.message,
    })
  })

  window.addEventListener('unhandledrejection', (event) => {
    logger.error('Unhandled promise rejection', {
      reason: event.reason,
    })
  })
}