export async function copyToClipboard(text: string): Promise<boolean> {
  // 优先使用现代 API 
  //  注意：navigator.clipboard 只在 HTTPS 或 localhost 下可用。这个版本做了降级处理，HTTP 环境也能工作。
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fallthrough to legacy
    }
  }

  // 降级兼容：使用 execCommand（已废弃但覆盖面广）
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.cssText =
      "position:fixed;top:-9999px;left:-9999px;opacity:0;";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const success = document.execCommand("copy");
    document.body.removeChild(textarea);
    return success;
  } catch {
    return false;
  }
}
