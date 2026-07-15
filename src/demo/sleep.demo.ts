// ① 骨架屏最少展示时间，避免加载太快导致的闪烁
setLoading(true);
const [data] = await Promise.all([
  fetchOrderList(),
  sleep(600), // 保证 loading 至少显示 600ms，体验更稳
]);
setLoading(false);

// ② 轮询接口（如支付结果查询）
async function pollPaymentResult(orderId: string) {
  for (let i = 0; i < 10; i++) {
    const result = await checkPaymentStatus(orderId);
    if (result.status === "paid") return result;
    await sleep(2000); // 每隔 2 秒查一次
  }
  throw new Error("支付结果查询超时");
}

// ③ 不稳定接口自动重试，失败时指数退避
const data = await withRetry(
  () => fetchWeatherData(cityCode),
  3, // 最多重试 3 次
  500, // 首次延迟 500ms，之后 1000ms、1500ms
);
