export function getAll<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

export function save<T>(key: string, items: T[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(items));
}

export function getNextId(counterKey: string, prefix: string): string {
  if (typeof window === "undefined") return `${prefix}-001`;
  const current = parseInt(localStorage.getItem(counterKey) ?? "0", 10);
  const next = current + 1;
  localStorage.setItem(counterKey, String(next));
  return `${prefix}-${String(next).padStart(3, "0")}`;
}
