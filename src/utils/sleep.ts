// 基础延时
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// 带重试的异步函数包装器
export async function withRetry<T>(
  fn: () => Promise<T>,
  retries: number = 3,
  delay: number = 1000,
): Promise<T> {
  let lastError: Error = new Error("Unknown error");
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
      if (i < retries - 1) {
        console.warn(`[withRetry] 第 ${i + 1} 次失败，${delay}ms 后重试...`);
        await sleep(delay * (i + 1)); // 指数退避
      }
    }
  }
  throw lastError;
}
