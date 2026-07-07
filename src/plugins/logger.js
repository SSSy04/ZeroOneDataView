const LOG_PREFIX = 'ZeroOneDataView';
let hooksInstalled = false;
function serializeValue(value) {
    if (value instanceof Error) {
        return {
            name: value.name,
            message: value.message,
            stack: value.stack,
        };
    }
    if (Array.isArray(value)) {
        return value.map((item) => serializeValue(item));
    }
    if (value !== null && typeof value === 'object') {
        const entries = Object.entries(value).map(([key, item]) => [
            key,
            serializeValue(item),
        ]);
        return Object.fromEntries(entries);
    }
    return value;
}
function emit(level, scope, message, payload) {
    const record = {
        timestamp: new Date().toISOString(),
        level,
        scope,
        message,
        payload: payload === undefined ? undefined : serializeValue(payload),
    };
    const writer = level === 'ERROR' ? console.error : level === 'WARN' ? console.warn : console.info;
    writer(`[${LOG_PREFIX}]`, record);
}
export function createScopedLogger(scope) {
    return {
        info(message, payload) {
            emit('INFO', scope, message, payload);
        },
        warn(message, payload) {
            emit('WARN', scope, message, payload);
        },
        error(message, payload) {
            emit('ERROR', scope, message, payload);
        },
    };
}
export const logger = createScopedLogger('root');
export function installGlobalLoggerHooks() {
    if (hooksInstalled || typeof window === 'undefined') {
        return;
    }
    hooksInstalled = true;
    window.addEventListener('error', (event) => {
        logger.error('Uncaught runtime error', {
            filename: event.filename,
            lineno: event.lineno,
            colno: event.colno,
            error: event.error,
            message: event.message,
        });
    });
    window.addEventListener('unhandledrejection', (event) => {
        logger.error('Unhandled promise rejection', {
            reason: event.reason,
        });
    });
}
