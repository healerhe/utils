// ① 表单提交前校验：有错误不允许提交
const formErrors = validateForm(formData);
if (isEmpty(formErrors)) {
  await submitOrder(formData);
} else {
  showErrors(formErrors);
}

// ② 接口请求：清理掉值为空的查询参数，避免传 undefined 给后端
const rawParams = {
  keyword: searchText,
  status: selectedStatus,
  page: currentPage,
};
const cleanParams = removeEmpty(rawParams);
// keyword 为空时不传这个字段，后端不报参数错误

// ③ 编辑页面：判断是否有未保存的改动
const originalData = deepClone(fetchedFormData); // 保存原始数据副本
const hasUnsavedChanges =
  JSON.stringify(formData) !== JSON.stringify(originalData);
if (hasUnsavedChanges) {
  showLeaveConfirm(); // 离开页面前弹确认框
}
