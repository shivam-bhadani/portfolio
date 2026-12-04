const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatMonth(value: string) {
  const [year, month] = value.split("-").map(Number);
  return `${months[month - 1]} ${year}`;
}

export function formatPeriod(start: string, end?: string) {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : "now"}`;
}

export function monthsBetween(start: string, end?: string, today = new Date()) {
  const [sy, sm] = start.split("-").map(Number);
  const [ey, em] = end ? end.split("-").map(Number) : [today.getFullYear(), today.getMonth() + 1];
  return (ey - sy) * 12 + (em - sm) + 1;
}

export function formatLength(totalMonths: number) {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  if (years === 0) return `${months} mo`;
  return months === 0 ? `${years} yr` : `${years} yr ${months} mo`;
}

export function roleMonths(role: { start: string; end?: string }, newer?: { start: string }) {
  const overlap = newer && role.end === newer.start ? 1 : 0;
  return monthsBetween(role.start, role.end) - overlap;
}
