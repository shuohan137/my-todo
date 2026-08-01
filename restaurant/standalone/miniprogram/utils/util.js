// 通用工具函数

function formatTime(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hour = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${year}-${month}-${day} ${hour}:${min}`;
}

function formatPrice(cents) {
  return (cents / 100).toFixed(2);
}

const ORDER_STATUS = {
  pending: '待支付',
  paid: '待接单',
  accepted: '制作中',
  ready: '待取餐',
  delivering: '配送中',
  completed: '已完成',
  cancelled: '已取消',
};

function getOrderStatusText(status) {
  return ORDER_STATUS[status] || '未知';
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

function calcCartTotal(cartItems) {
  let totalCount = 0, totalPrice = 0;
  cartItems.forEach(item => {
    totalCount += item.quantity;
    totalPrice += item.price * item.quantity;
  });
  return { totalCount, totalPrice };
}

module.exports = { formatTime, formatPrice, getOrderStatusText, ORDER_STATUS, generateId, calcCartTotal };
