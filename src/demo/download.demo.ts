// ① 报表导出：后端返回二进制流，前端触发 xlsx 下载
const handleExport = async () => {
const blob = await exportOrdersAsBlob({ month: "2024-04" });
  downloadBlob(blob, `订单报表-2024年4月-${Date.now()}.xlsx`);
};

// ② 前端生成 CSV 并下载（无需后端）
const handleExportCsv = () => {
const headers = ["订单号", "商品名称", "金额", "状态"];
const rows = orderList.map(o => [o.orderId, o.productName, o.amount, o.status]);
const csv = [headers, ...rows].map(row => row.join(",")).join("\n");
  downloadText(" " + csv, "订单数据.csv", "text/csv;charset=utf-8"); //   解决 Excel 乱码
};

// ③ 下载后端静态资源（如合同 PDF、发票）
<Button onClick={() => downloadFile(contract.url, `合同-${contract.id}.pdf`)}>
  下载合同
</Button>