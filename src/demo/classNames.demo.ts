// ① 按钮状态：根据多个条件组合类名
<button
  className={classNames(
    "btn",
    "btn-md",
    isPrimary && "btn-primary",
    isLoading && "btn-loading",
    isDisabled && "btn-disabled opacity-50 cursor-not-allowed"
  )}
  disabled={isDisabled}
>
  {isLoading ? "提交中..." : "立即提交"}
</button>

// ② 表格行高亮：选中行 + 斑马纹
rows.map((row, index) => (
  <tr
    key={row.id}
    className={classNames(
      "table-row",
      index % 2 === 0 && "bg-gray-50",
      selectedIds.includes(row.id) && "bg-blue-100 font-semibold"
    )}
  />
))

// ③ 导航菜单：当前激活项高亮
<NavItem className={classNames("nav-item", isActive && "nav-item--active")} />