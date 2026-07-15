// 首字母大写
export function capitalize(str: string): string {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

// 驼峰转中划线（camelCase → kebab-case）
export function camelToKebab(str: string): string {
  return str
    .replace(/([A-Z])/g, "-$1")
    .toLowerCase()
    .replace(/^-/, "");
}

// 截断长文本，超出显示省略号
export function truncate(
  str: string,
  maxLength: number,
  ellipsis = "...",
): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - ellipsis.length) + ellipsis;
}

// 手机号脱敏：138****8888
export function maskPhone(phone: string): string {
  return phone.replace(/(\d{3})\d{4}(\d{4})/, "$1****$2");
}

// 金额格式化：12345.6 => ¥12,345.60
export function formatCurrency(
  amount: number,
  currency = "CNY",
  locale = "zh-CN",
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}
