import { formatDate } from "../utils/formatDate";

// ① 订单列表：显示下单时间
formatDate("2024-04-22T14:30:00", { showTime: true })
// => "2024年4月22日 14:30:00"

// ② 导出文件名：生成带日期的文件名，避免覆盖
const filename = `订单报表-${formatDate(new Date(), { separator: "-" })}.xlsx`;
// => "订单报表-2024-04-22.xlsx"

// ③ 对接国际化：英文环境切换 locale
formatDate("2024-04-22", { locale: "en-US" })
// => "Apr 22, 2024"