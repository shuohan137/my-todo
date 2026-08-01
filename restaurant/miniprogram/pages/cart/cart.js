// 购物车页
const cart = require('../../utils/cart');

Page({
  data: {
    cartItems: [],
    totalCount: 0,
    totalPrice: 0,
    orderMode: 'dine_in',

    // 左滑删除
    startX: 0,
    currentSwipeIndex: -1,

    // 规格修改弹窗
    showSpecPopup: false,
    editingDish: null,
    editingIndex: -1,
  },

  onLoad() {
    const app = getApp();
    this.setData({ orderMode: app.globalData.orderMode });
  },

  onShow() {
    this.refreshCart();
  },

  refreshCart() {
    const summary = cart.getCartSummary();
    const app = getApp();
    this.setData({
      cartItems: summary.items,
      totalCount: summary.totalCount,
      totalPrice: summary.totalPrice,
      orderMode: app.globalData.orderMode,
    });
  },

  // 修改数量
  onIncrease(e) {
    const index = e.currentTarget.dataset.index;
    const item = this.data.cartItems[index];
    cart.updateQuantity(item.dishId, item.specKey, item.quantity + 1);
    this.refreshCart();
  },

  onDecrease(e) {
    const index = e.currentTarget.dataset.index;
    const item = this.data.cartItems[index];
    if (item.quantity <= 1) {
      // 确认删除
      wx.showModal({
        title: '提示',
        content: '确定要删除该菜品吗？',
        success: (res) => {
          if (res.confirm) {
            cart.updateQuantity(item.dishId, item.specKey, 0);
            this.refreshCart();
          }
        },
      });
    } else {
      cart.updateQuantity(item.dishId, item.specKey, item.quantity - 1);
      this.refreshCart();
    }
  },

  // 左滑开始
  onTouchStart(e) {
    this.setData({ startX: e.touches[0].clientX });
  },

  onTouchEnd(e) {
    const endX = e.changedTouches[0].clientX;
    const diff = this.data.startX - endX;
    const index = e.currentTarget.dataset.index;

    if (diff > 60) {
      // 左滑超过60px，显示删除按钮
      this.setData({ currentSwipeIndex: index });
    } else if (diff < -30) {
      // 右滑，隐藏
      this.setData({ currentSwipeIndex: -1 });
    }
  },

  // 左滑删除
  onSwipeDelete(e) {
    const index = e.currentTarget.dataset.index;
    const item = this.data.cartItems[index];
    cart.removeFromCart(item.dishId, item.specKey);
    this.setData({ currentSwipeIndex: -1 });
    this.refreshCart();
  },

  // 清空购物车
  onClearCart() {
    if (this.data.cartItems.length === 0) return;
    wx.showModal({
      title: '清空购物车',
      content: '确定要清空购物车吗？',
      success: (res) => {
        if (res.confirm) {
          cart.clearCart();
          this.refreshCart();
        }
      },
    });
  },

  // 去结算
  onCheckout() {
    if (this.data.cartItems.length === 0) {
      wx.showToast({ title: '购物车为空', icon: 'none' });
      return;
    }
    wx.navigateTo({ url: '/pages/checkout/checkout' });
  },

  // 继续点餐
  onContinueOrder() {
    wx.switchTab({ url: '/pages/index/index' });
  },
});
