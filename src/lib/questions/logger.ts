// Logger gọn nhẹ cho questions module, theo cùng triết lý banner/logger.
// - Prefix để dễ grep trong Metro console.
// - Chỉ in ra console khi __DEV__ để production build không spam.

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const PREFIX = '[question]';

const isDev = typeof __DEV__ !== 'undefined' && __DEV__;

function shouldLog(level: LogLevel): boolean {
  if (isDev)
    return true;
  // Production: chỉ giữ warn/error để dễ truy vết sự cố thật.
  return level === 'warn' || level === 'error';
}

// eslint-disable-next-line max-params
function emit(level: LogLevel, scope: string, message: string, fields?: Record<string, unknown>) {
  if (!shouldLog(level))
    return;

  const tag = `${PREFIX}:${scope}`;
  const line = fields ? `${tag} ${message} ${format(fields)}` : `${tag} ${message}`;

  const fn = level === 'error'
    ? console.error
    : level === 'warn'
      ? console.warn
      : level === 'info'
        ? console.info
        : console.debug;
  fn(line);
}

function format(fields: Record<string, unknown>): string {
  try {
    return JSON.stringify(fields);
  }
  catch {
    return '<unserializable>';
  }
}

type LogFn = (scope: string, message: string, fields?: Record<string, unknown>) => void;

export const questionLog = {
  debug: ((scope, message, fields) => emit('debug', scope, message, fields)) as LogFn,
  info: ((scope, message, fields) => emit('info', scope, message, fields)) as LogFn,
  warn: ((scope, message, fields) => emit('warn', scope, message, fields)) as LogFn,
  error: ((scope, message, fields) => emit('error', scope, message, fields)) as LogFn,
};
