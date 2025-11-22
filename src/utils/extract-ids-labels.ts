export function extractKeysAndLabels<T>(
  items: T[],
  getLabel: (item: T) => string,
  keyField?: keyof T,
): [string[], Map<string, string>] {
  const key = (keyField ?? "id") as keyof T;

  const ids = items.map(item => String(item[key]));
  const labelMap = new Map<string, string>(items.map(item => [String(item[key]), getLabel(item)]));

  return [ids, labelMap];
}
