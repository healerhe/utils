import { capitalize, formatCurrency, maskPhone, truncate } from "../utils/string"

// ① 状态枚举展示（后端返回小写，前端展示首字母大写）
capitalize("pending")  // => "Pending"
capitalize("active")   // => "Active"

// ② 订单列表：超长商品名截断显示
truncate("2024年春季新款女士羊绒大衣长款双面呢加厚保暖外套", 20)
// => "2024年春季新款女士羊绒大衣长款双..."

// ③ 用户信息脱敏展示
maskPhone("13812348888")   // => "138****8888"

// ④ 价格展示
formatCurrency(12345.6)    // => "¥12,345.60"
formatCurrency(99, "USD", "en-US")  // => "$99.00"