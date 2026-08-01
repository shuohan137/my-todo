// 通用工具函数

// 格式化时间
function formatTime(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hour = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${year}-${month}-${day} ${hour}:${min}`;
}

// 格式化价格（分转元）
function formatPrice(cents) {
  return (cents / 100).toFixed(2);
}

// 订单状态映射
const ORDER_STATUS = {
  pending: '待支付',
  paid: '待接单',
  accepted: '制作中',
  ready: '待取餐',
  delivering: '配送中',
  completed: '已完成',
  cancelled: '已取消',
};

// 获取订单状态文本
function getOrderStatusText(status) {
  return ORDER_STATUS[status] || '未知';
}

// 生成唯一ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

// 计算购物车总价和数量
function calcCartTotal(cartItems) {
  let totalCount = 0;
  let totalPrice = 0;
  cartItems.forEach(item => {
    totalCount += item.quantity;
    totalPrice += item.price * item.quantity;
  });
  return { totalCount, totalPrice };
}

module.exports = {
  formatTime,
  formatPrice,
  getOrderStatusText,
  ORDER_STATUS,
  generateId,
  calcCartTotal,
};
