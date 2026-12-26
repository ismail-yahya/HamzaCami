export type LogLevel = 'error' | 'warn' | 'info' | 'debug';

const REDACTED_KEYS = new Set([
  'password',
  'cookie',
  'secret',
  'fullname',
  'contactinfo',
  'message',
]);

function redactValue(value: unknown, seen: WeakSet<object>): unknown {
  if (value === null || typeof value !== 'object') {
    return value;
  }

  if (seen.has(value)) {
    return '[CIRCULAR]';
  }
  seen.add(value);

  if (Array.isArray(value)) {
    return value.map((item) => redactValue(item, seen));
  }

  const result: Record<string, unknown> = {};
  for (const [key, entryValue] of Object.entries(value)) {
    if (REDACTED_KEYS.has(key.toLowerCase())) {
      result[key] = '[REDACTED]';
    } else {
      result[key] = redactValue(entryValue, seen);
    }
  }
  return result;
}

function writeLog(
  level: LogLevel,
  component: string,
  message: string,
  meta?: Record<string, unknown>,
): void {
  if (level === 'debug' && process.env.NODE_ENV === 'production') {
    return;
  }

  const entry = {
    timestamp: new Date().toISOString(),
    level,
    component,
    message,
    meta: meta ? redactValue(meta, new WeakSet<object>()) : undefined,
  };

  const line = `${JSON.stringify(entry)}\n`;
  if (level === 'error' || level === 'warn') {
    process.stderr.write(line);
  } else {
    process.stdout.write(line);
  }
}

/**
 * Structured single-line JSON logger with automatic PII and secret redaction.
 */
export const logger = {
  /** Logs an error-level event to stderr. */
  error(component: string, message: string, meta?: Record<string, unknown>) {
    writeLog('error', component, message, meta);
  },
  /** Logs a warning-level event to stderr. */
  warn(component: string, message: string, meta?: Record<string, unknown>) {
    writeLog('warn', component, message, meta);
  },
  /** Logs an info-level event to stdout. */
  info(component: string, message: string, meta?: Record<string, unknown>) {
    writeLog('info', component, message, meta);
  },
  /** Logs a debug-level event to stdout (suppressed in production). */
  debug(component: string, message: string, meta?: Record<string, unknown>) {
    writeLog('debug', component, message, meta);
  },
};
