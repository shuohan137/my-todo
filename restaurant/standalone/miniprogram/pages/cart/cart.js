// 购物车页 — 多门店版
var cart = require('../../utils/cart');

Page({
  data: {
    cartItems: [], totalCount: 0, totalPrice: 0,
    deliveryFee: 0, discount: 0, finalPrice: 0,
    freeDeliveryThreshold: 3800,
    remark: '',
    selectedAddress: null, hasAddress: false,
    storeName: '',
  },

  onLoad: function() {
    this.loadAddress();
    var app = getApp();
    if (app.globalData.currentStore) {
      this.setData({ storeName: app.globalData.currentStore.name });
      wx.setNavigationBarTitle({ title: '购物车 · ' + app.globalData.currentStore.shortName });
    }
  },

  onShow: function() { this.refreshCart(); this.loadAddress(); },

  loadAddress: function() {
    var addresses = wx.getStorageSync('addresses') || [];
    var defaultAddr = addresses.find(function(a) { return a.isDefault; }) || addresses[0];
    if (defaultAddr) this.setData({ selectedAddress: defaultAddr, hasAddress: true });
  },

  refreshCart: function() {
    var summary = cart.getCartSummary();
    var deliveryFee = summary.totalPrice >= this.data.freeDeliveryThreshold ? 0 : 300;
    var discount = summary.totalPrice >= 3800 ? 500 : 0;
    var finalPrice = summary.totalPrice + deliveryFee - discount;
    this.setData({ cartItems: summary.items, totalCount: summary.totalCount, totalPrice: summary.totalPrice, deliveryFee: deliveryFee, discount: discount, finalPrice: finalPrice });
  },

  onIncrease: function(e) {
    var item = this.data.cartItems[e.currentTarget.dataset.index];
    cart.updateQuantity(item.dishId, item.specKey, item.quantity + 1);
    this.refreshCart();
  },

  onDecrease: function(e) {
    var item = this.data.cartItems[e.currentTarget.dataset.index];
    if (item.quantity <= 1) {
      var self = this;
      wx.showModal({
        title: '提示', content: '确定要删除该菜品吗？',
        success: function(res) { if (res.confirm) { cart.updateQuantity(item.dishId, item.specKey, 0); self.refreshCart(); } }
      });
    } else { cart.updateQuantity(item.dishId, item.specKey, item.quantity - 1); this.refreshCart(); }
  },

  onRemarkInput: function(e) { this.setData({ remark: e.detail.value }); },

  onPlaceOrder: function() {
    if (this.data.cartItems.length === 0) { wx.showToast({ title: '购物车为空', icon: 'none' }); return; }
    wx.navigateTo({ url: '/pages/checkout/checkout' });
  },

  // 切换地址
  onSelectAddress: function() { wx.navigateTo({ url: '/pages/address/address?select=1' }); },

  onBack: function() { wx.navigateBack(); },
});
