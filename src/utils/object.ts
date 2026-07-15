export function isEmpty(
  value: Record<string, unknown> | null | undefined | unknown[],
): boolean {
  if (value === null || value === undefined) return true;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === "object") {
    return Object.keys(value).length === 0;
  }
  return false;
}

// 深度克隆（简单对象，无循环引用）
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

// 删除对象中值为 undefined / null / '' 的字段（清理请求参数常用）
export function removeEmpty<T extends Record<string, unknown>>(
  obj: T,
): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(
      ([, v]) => v !== undefined && v !== null && v !== "",
    ),
  ) as Partial<T>;
}
