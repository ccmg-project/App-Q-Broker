// Logger gọn nhẹ cho toàn bộ app, tập trung log auth flow.
// - Prefix mọi dòng để dễ grep trong Metro console.
// - Che email và token (chỉ hiện vài ký tự đầu) để tránh lộ PII/secrets.
// - Chỉ in ra console khi __DEV__ để production build không spam.

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const PREFIX = '[auth]';
const EMAIL_KEY_REGEX = /^email$/i;
// Match các key thực sự chứa token/password/secret, không match boolean như hasToken.
const SECRET_KEY_REGEX = /^(access|refresh)?token$|^password$|^secret$/i;

const isDev = typeof __DEV__ !== 'undefined' && __DEV__;

function maskEmail(email: string | null | undefined): string {
  if (!email)
    return '<none>';
  const [local, domain] = email.split('@');
  if (!local || !domain)
    return '<invalid>';
  const head = local.slice(0, 2);
  return `${head}***@${domain}`;
}

function maskToken(token: string | null | undefined): string {
  if (!token)
    return '<none>';
  if (token.length <= 8)
    return '***';
  return `${token.slice(0, 8)}…`;
}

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

  const safeFields = fields
    ? sanitize(fields)
    : undefined;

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
    if (EMAIL_KEY_REGEX.test(k)) {
      out[k] = typeof v === 'string' ? maskEmail(v) : '<masked>';
    }
    else if (SECRET_KEY_REGEX.test(k)) {
      out[k] = typeof v === 'string' ? maskToken(v) : '<masked>';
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

export const authLog = {
  debug: ((scope, message, fields) => emit('debug', scope, message, fields)) as LogFn,
  info: ((scope, message, fields) => emit('info', scope, message, fields)) as LogFn,
  warn: ((scope, message, fields) => emit('warn', scope, message, fields)) as LogFn,
  error: ((scope, message, fields) => emit('error', scope, message, fields)) as LogFn,
  // Export helpers để nơi khác dùng khi cần log payload thô.
  maskEmail,
  maskToken,
};
