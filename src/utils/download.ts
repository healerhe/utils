// 通过 URL 下载文件
export function downloadFile(url: string, filename: string): void {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();

  // 延迟移除，Safari 下立即移除会导致下载中断
  setTimeout(() => document.body.removeChild(a), 100);
}

// 把 Blob 数据下载为文件（适用于前端生成内容，如 CSV）
export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  downloadFile(url, filename);
  // 释放内存
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// 把字符串内容下载为文件
export function downloadText(
  content: string,
  filename: string,
  mimeType = "text/plain;charset=utf-8",
): void {
  const blob = new Blob([content], { type: mimeType });
  downloadBlob(blob, filename);
}
