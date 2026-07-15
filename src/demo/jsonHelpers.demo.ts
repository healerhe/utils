import { safeJsonParse, safeJsonStringify } from "../utils/jsonHelpers";

// ① 读取本地用户配置，解析失败给默认值，不崩溃
interface UserSettings {
  theme: "light" | "dark";
  language: string;
  pageSize: number;
}
const settings = safeJsonParse<UserSettings>(
  localStorage.getItem("user_settings"),
  { theme: "light", language: "zh-CN", pageSize: 20 }
);

// ② 处理接口返回的 JSON 字符串字段
//    有些后端会把对象序列化成字符串塞进字段里
const extra = safeJsonParse<Record<string, string>>(order.extraInfo, {});

// ③ 保存前防止循环引用报错（比如含 DOM 引用的对象）
const cache = safeJsonStringify(complexObject);
localStorage.setItem("cache", cache);