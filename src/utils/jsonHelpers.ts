export function safeJsonParse<T = unknown>(
  str: string | null | undefined,
  fallback: T = undefined as unknown as T,
): T {
  if (str === null || str === undefined || str.trim() === "") {
    return fallback;
  }
  try {
    return JSON.parse(str) as T;
  } catch {
    console.warn("[safeJsonParse] 解析失败，已返回 fallback:", str);
    return fallback;
  }
}

// 反向：安全序列化，避免循环引用崩溃
export function safeJsonStringify(value: unknown, fallback = "{}"): string {
  try {
    return JSON.stringify(value);
  } catch {
    return fallback;
  }
}
