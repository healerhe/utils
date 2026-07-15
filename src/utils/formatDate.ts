type DateFormatOptions = {
  locale?: string;
  showTime?: boolean;
  separator?: string;
};

export function formatDate(
  date: string | number | Date,
  options: DateFormatOptions = {},
): string {
  const { locale = "zh-CN", showTime = false, separator } = options;
  const d = new Date(date);

  if (isNaN(d.getTime())) return "日期无效";

  if (separator) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const base = [y, m, day].join(separator);
    if (!showTime) return base;
    const h = String(d.getHours()).padStart(2, "0");
    const min = String(d.getMinutes()).padStart(2, "0");
    const s = String(d.getSeconds()).padStart(2, "0");
    return `${base} ${h}:${min}:${s}`;
  }

  const dateOpts: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
  };
  if (showTime) {
    dateOpts.hour = "2-digit";
    dateOpts.minute = "2-digit";
    dateOpts.second = "2-digit";
  }

  return d.toLocaleDateString(locale, dateOpts);
}
