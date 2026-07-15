// ① 邀请好友：一键复制邀请链接
const handleCopyInvite = async () => {
const link = `https://example.com/register?ref=${userId}`;
const ok = await copyToClipboard(link);
  message.success(ok ? "邀请链接已复制！去分享给好友吧 🎉" : "复制失败，请手动复制");
};

// ② 代码展示块：复制代码按钮
const CodeBlock = ({ code }: { code: string }) => {
const [copied, setCopied] = useState(false);
const handleCopy = async () => {
    const ok = await copyToClipboard(code);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // 2秒后恢复
    }
  };
return (
    <div className="code-block">
      <pre>{code}</pre>
      <button onClick={handleCopy}>{copied ? "✅ 已复制" : "复制"}</button>
    </div>
  );
};

// ③ 订单详情：复制订单号
<span onClick={() => copyToClipboard(order.orderNo).then(ok => ok && toast("已复制"))}>
  {order.orderNo} 📋
</span>