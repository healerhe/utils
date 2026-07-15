// 数组去重（基本类型）
export function uniqueArray<T>(arr: T[]): T[] {
  return [...new Set(arr)];
}

// 按对象字段去重
export function uniqueBy<T>(arr: T[], key: keyof T): T[] {
  const seen = new Set();
  return arr.filter((item) => {
    const val = item[key];
    if (seen.has(val)) return false;
    seen.add(val);
    return true;
  });
}

// 数组分块（大列表分批处理）
export function chunk<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

// 数组扁平化（兼容性更好）
export function flatDeep<T>(arr: (T | T[])[], depth = 1): T[] {
  return arr.flat(depth) as T[];
}

// 按字段排序
export function sortBy<T>(
  arr: T[],
  key: keyof T,
  order: "asc" | "desc" = "asc",
): T[] {
  return [...arr].sort((a, b) => {
    const va = a[key];
    const vb = b[key];
    if (va < vb) return order === "asc" ? -1 : 1;
    if (va > vb) return order === "asc" ? 1 : -1;
    return 0;
  });
}
