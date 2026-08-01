// 全局购物车管理
// 购物车数据存储在 app.globalData.cartItems 中

const CART_KEY = 'cart_items';

// 从本地存储加载购物车
function loadCart() {
  try {
    const data = wx.getStorageSync(CART_KEY);
    return data || [];
  } catch (e) {
    return [];
  }
}

// 保存购物车到本地存储
function saveCart(items) {
  try {
    wx.setStorageSync(CART_KEY, items);
  } catch (e) {
    console.error('保存购物车失败:', e);
  }
}

// 查找购物车中是否已有相同菜品+相同规格
function findItemIndex(items, dishId, specKey) {
  return items.findIndex(item => item.dishId === dishId && item.specKey === specKey);
}

// 添加菜品到购物车
function addToCart(dish, specKey, specText, price, quantity = 1) {
  const items = loadCart();
  const index = findItemIndex(items, dish._id || dish.id, specKey);

  if (index >= 0) {
    items[index].quantity += quantity;
  } else {
    items.push({
      dishId: dish._id || dish.id,
      name: dish.name,
      image: dish.image,
      specKey: specKey,       // 规格组合key，如 "微辣_大份"
      specText: specText,     // 规格显示文本，如 "微辣 / 大份"
      price: price,           // 该规格对应的单价（分）
      quantity: quantity,
    });
  }

  saveCart(items);
  return items;
}

// 从购物车删除
function removeFromCart(dishId, specKey) {
  const items = loadCart();
  const filtered = items.filter(
    item => !(item.dishId === dishId && item.specKey === specKey)
  );
  saveCart(filtered);
  return filtered;
}

// 修改数量
function updateQuantity(dishId, specKey, quantity) {
  const items = loadCart();
  const index = findItemIndex(items, dishId, specKey);
  if (index >= 0) {
    if (quantity <= 0) {
      items.splice(index, 1);
    } else {
      items[index].quantity = quantity;
    }
  }
  saveCart(items);
  return items;
}

// 清空购物车
function clearCart() {
  saveCart([]);
  return [];
}

// 获取购物车
function getCart() {
  return loadCart();
}

// 获取购物车总数量和总价
function getCartSummary() {
  const items = loadCart();
  let totalCount = 0;
  let totalPrice = 0;
  items.forEach(item => {
    totalCount += item.quantity;
    totalPrice += item.price * item.quantity;
  });
  return { items, totalCount, totalPrice };
}

module.exports = {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  getCart,
  getCartSummary,
};
