export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function truncate(value: string, maxLength: number) {
  if (value.length <= maxLength) return value;
  return `${value.slice(0, maxLength - 1)}...`;
}

export function severityLabel(value: number) {
  if (value >= 5) return "高";
  if (value >= 3) return "中";
  return "低";
}

