
import { debounce } from "../utils/debounce";

// ① 电商后台：商品搜索，用户停止输入 400ms 后再发请求
//    接口调用量降低 80%，服务器压力大幅减少
const handleProductSearch = debounce((keyword: string) => {
  fetchProductList({ keyword, page: 1 });
}, 400);

// ② 数据大屏：监听窗口 resize，停止拖拽后才重绘图表
//    避免 resize 过程中图表一直重新渲染，导致页面卡死
const handleResize = debounce(() => {
  chart.resize();
}, 200);
window.addEventListener("resize", handleResize);

// ③ 表单校验：用户输入手机号时实时校验格式
//    停止输入 500ms 后才触发，不要每输入一个数字就校验
const validatePhone = debounce((value: string) => {
  const isValid = /^1[3-9]\d{9}$/.test(value);
  setPhoneError(isValid ? "" : "请输入正确的手机号");
}, 500);
