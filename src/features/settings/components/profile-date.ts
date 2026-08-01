const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})/;
// Hỗ trợ dd/mm/yyyy hoặc d/m/yyyy (1-2 chữ số ngày/tháng)
const DISPLAY_DATE_PATTERN = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;
function pad(value: number): string {
  return String(value).padStart(2, '0');
}

/** Hiển thị ngày sinh dạng ngày/tháng/năm, không để lộ phần thời gian ISO. */
export function formatBirthDate(value?: string | null): string {
  if (!value)
    return '';

  const dateOnly = ISO_DATE_PATTERN.exec(value);
  if (dateOnly) {
    return `${dateOnly[3]}/${dateOnly[2]}/${dateOnly[1]}`;
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime()))
    return value;

  return `${pad(date.getUTCDate())}/${pad(date.getUTCMonth() + 1)}/${date.getUTCFullYear()}`;
}

/** Chuẩn hóa ngày người dùng nhập về ISO date-only để BE validate ổn định. */
export function normalizeBirthDate(value: string): string {
  const trimmed = value.trim();
  const displayDate = DISPLAY_DATE_PATTERN.exec(trimmed);

  if (displayDate) {
    return `${displayDate[3]}-${displayDate[2]}-${displayDate[1]}`;
  }

  return trimmed;
}
