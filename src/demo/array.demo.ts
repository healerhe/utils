import { chunk, sortBy, uniqueArray, uniqueBy } from "../utils/array";
import { sleep } from "../utils/sleep";

// ① 合并多个接口的标签列表，去掉重复 ID
const allTagIds = uniqueArray([...userTags, ...hotTags, ...defaultTags]);

// ② 接口返回可能有重复数据，按 id 字段去重
const uniqueOrders = uniqueBy(orderList, "orderId");

// ③ 批量上传：1000 张图片分批处理，每批 20 张，避免并发太高
const batches = chunk(imageList, 20);
for (const batch of batches) {
  await Promise.all(batch.map(uploadImage));
  await sleep(200); // 批次间稍微等一下
}

// ④ 商品列表按价格升序排列
const sortedProducts = sortBy(productList, "price", "asc");
