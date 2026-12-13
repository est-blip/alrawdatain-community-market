// Keep known empty fields and any additional stored JSON fields visible.
export function storedDetailFields(value: object, requiredKeys: readonly string[]) {
  const fields = new Map<string, unknown>(requiredKeys.map((key) => [key, null]));
  for (const [key, entry] of Object.entries(value)) fields.set(key, entry);
  return [...fields].map(([key, entry]) => ({ key, value: entry }));
}

export function detailValue(value: unknown): string {
  if (value === null || value === undefined || value === "") return "غير مذكور";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}