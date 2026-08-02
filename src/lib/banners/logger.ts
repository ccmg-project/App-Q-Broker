// Logger gọn nhẹ cho banner module, theo cùng triết lý auth logger.
// - Prefix để dễ grep trong Metro console.
// - Chỉ in ra console khi __DEV__ để production build không spam.

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const PREFIX = '[banner]';
const SECRET_KEY_REGEX = /^password$|secret|^token$/i;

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

  const safeFields = fields ? sanitize(fields) : undefined;
  const tag = `${PREFIX}:${scope}`;
  const line = safeFields
    ? `${tag} ${message} ${format(safeFields)}`
    : `${tag} ${message}`;

  const fn = level === 'error'
    ? console.error
    : level === 'warn'
      ? console.warn
      : level === 'info'
        ? console.info
        : console.debug;
  fn(line);
}

function sanitize(fields: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(fields)) {
    if (v === undefined)
      continue;
    if (SECRET_KEY_REGEX.test(k)) {
      out[k] = '<masked>';
    }
    else if (v instanceof Error) {
      out[k] = { name: v.name, message: v.message };
    }
    else {
      out[k] = v;
    }
  }
  return out;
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

export const bannerLog = {
  debug: ((scope, message, fields) => emit('debug', scope, message, fields)) as LogFn,
  info: ((scope, message, fields) => emit('info', scope, message, fields)) as LogFn,
  warn: ((scope, message, fields) => emit('warn', scope, message, fields)) as LogFn,
  error: ((scope, message, fields) => emit('error', scope, message, fields)) as LogFn,
};
