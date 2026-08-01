// 全局购物车管理 — 多门店版

var CART_KEY = 'cart_items';

function loadCart() { try { return wx.getStorageSync(CART_KEY) || []; } catch (e) { return []; } }
function saveCart(items) { try { wx.setStorageSync(CART_KEY, items); } catch (e) {} }

function findItemIndex(items, dishId, specKey) {
  return items.findIndex(function(item) { return item.dishId === dishId && item.specKey === specKey; });
}

// 检查购物车是否属于其他门店
function checkStoreConflict(storeId) {
  var items = loadCart();
  if (items.length === 0) return false;
  return items.some(function(item) { return !item.storeId || item.storeId !== storeId; });
}

// 获取购物车所属门店ID
function getCartStoreId() {
  var items = loadCart();
  return items.length > 0 ? (items[0].storeId || '') : '';
}

function addToCart(dish, specKey, specText, price, quantity, storeId) {
  if (!quantity) quantity = 1;
  var items = loadCart();
  var index = findItemIndex(items, dish._id || dish.id, specKey);
  if (index >= 0) {
    items[index].quantity += quantity;
  } else {
    items.push({
      dishId: dish._id || dish.id,
      name: dish.name,
      image: dish.image,
      specKey: specKey,
      specText: specText,
      price: price,
      quantity: quantity,
      storeId: storeId || dish.storeId || ''
    });
  }
  saveCart(items);
  return items;
}

function removeFromCart(dishId, specKey) {
  var items = loadCart().filter(function(item) {
    return !(item.dishId === dishId && item.specKey === specKey);
  });
  saveCart(items);
  return items;
}

function updateQuantity(dishId, specKey, quantity) {
  var items = loadCart();
  var index = findItemIndex(items, dishId, specKey);
  if (index >= 0) {
    if (quantity <= 0) items.splice(index, 1);
    else items[index].quantity = quantity;
  }
  saveCart(items);
  return items;
}

function clearCart() { saveCart([]); return []; }

function getCart() { return loadCart(); }

function getCartSummary() {
  var items = loadCart();
  var totalCount = 0;
  var totalPrice = 0;
  items.forEach(function(item) {
    totalCount += item.quantity;
    totalPrice += item.price * item.quantity;
  });
  return { items: items, totalCount: totalCount, totalPrice: totalPrice };
}

module.exports = {
  addToCart: addToCart,
  removeFromCart: removeFromCart,
  updateQuantity: updateQuantity,
  clearCart: clearCart,
  getCart: getCart,
  getCartSummary: getCartSummary,
  checkStoreConflict: checkStoreConflict,
  getCartStoreId: getCartStoreId
};
