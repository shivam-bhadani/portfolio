const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatMonth(value: string) {
  const [year, month] = value.split("-").map(Number);
  return `${months[month - 1]} ${year}`;
}

export function formatPeriod(start: string, end?: string) {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : "now"}`;
}
