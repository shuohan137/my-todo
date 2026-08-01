// 订单确认页 — 多门店版
var cart = require('../../utils/cart');
var mockData = require('../../utils/mock-data');

Page({
  data: {
    cartItems: [], totalPrice: 0,
    deliveryFee: 0, discount: 0, finalPrice: 0, freeDeliveryThreshold: 3800,
    orderMode: 'dine_in',
    tableNo: '',
    selectedAddress: null, hasAddress: false,
    remark: '', submitting: false,
    showAddressForm: false, editingAddress: null,
    storeName: '',
  },

  onLoad: function() {
    var app = getApp();
    var mode = app.globalData.orderMode || 'dine_in';
    if (app.globalData.currentStore) {
      this.setData({ storeName: app.globalData.currentStore.name });
    }
    this.setData({ orderMode: mode });
    this.loadCart();
    this.loadAddress();
  },

  onShow: function() { this.loadCart(); this.loadAddress(); },

  loadCart: function() {
    var summary = cart.getCartSummary();
    var deliveryFee = summary.totalPrice >= this.data.freeDeliveryThreshold ? 0 : 300;
    var discount = summary.totalPrice >= 3800 ? 500 : 0;
    var finalPrice = summary.totalPrice + deliveryFee - discount;
    this.setData({ cartItems: summary.items, totalPrice: summary.totalPrice, deliveryFee: deliveryFee, discount: discount, finalPrice: finalPrice });
  },

  loadAddress: function() {
    var addresses = wx.getStorageSync('addresses') || [];
    var defaultAddr = addresses.find(function(a) { return a.isDefault; }) || addresses[0];
    if (defaultAddr) this.setData({ selectedAddress: defaultAddr, hasAddress: true });
  },

  onModeChange: function(e) {
    this.setData({ orderMode: e.currentTarget.dataset.mode });
    getApp().setOrderMode(e.currentTarget.dataset.mode);
    this.loadCart();
  },
  onTableNoInput: function(e) { this.setData({ tableNo: e.detail.value }); },

  onAddAddress: function() { this.setData({ showAddressForm: true, editingAddress: null }); },

  onAddressSave: function(e) {
    var data = e.detail;
    var addresses = wx.getStorageSync('addresses') || [];
    if (data.isDefault) addresses.forEach(function(a) { a.isDefault = false; });
    var newAddr = { _id: 'addr_' + Date.now(), name: data.name, phone: data.phone, detail: data.detail, tag: data.tag || '', isDefault: data.isDefault };
    if (addresses.length === 0) newAddr.isDefault = true;
    addresses.push(newAddr);
    wx.setStorageSync('addresses', addresses);
    this.setData({ showAddressForm: false, selectedAddress: newAddr, hasAddress: true });
  },

  onAddressCancel: function() { this.setData({ showAddressForm: false }); },

  onSubmitOrder: function() {
    if (this.data.submitting) return;
    if (this.data.orderMode === 'takeout' && !this.data.selectedAddress) { wx.showToast({ title: '请选择收货地址', icon: 'none' }); return; }
    if (this.data.orderMode === 'dine_in' && !this.data.tableNo.trim()) { wx.showToast({ title: '请输入桌号', icon: 'none' }); return; }
    this.setData({ submitting: true });
    var self = this;
    wx.showModal({
      title: '确认支付', content: '应付金额：¥' + (this.data.finalPrice / 100).toFixed(2), confirmText: '立即支付',
      success: function(res) {
        if (res.confirm) self.createOrder(); else self.setData({ submitting: false });
      }
    });
  },

  createOrder: function() {
    var app = getApp();
    var orderData = {
      items: this.data.cartItems.map(function(item) { return { dishId: item.dishId, name: item.name, specKey: item.specKey, specText: item.specText, price: item.price, quantity: item.quantity }; }),
      totalPrice: this.data.finalPrice,
      mode: this.data.orderMode,
      address: this.data.orderMode === 'takeout' ? this.data.selectedAddress : null,
      tableNo: this.data.orderMode === 'dine_in' ? this.data.tableNo : '',
      remark: this.data.remark,
      storeId: app.globalData.currentStore ? app.globalData.currentStore._id : '',
      storeName: app.globalData.currentStore ? app.globalData.currentStore.name : '',
    };
    var order = mockData.createOrder(orderData);
    cart.clearCart(); app.refreshCart();
    this.setData({ submitting: false });
    var self = this;
    wx.showToast({ title: '下单成功', icon: 'success', duration: 1500,
      success: function() { setTimeout(function() { wx.switchTab({ url: '/pages/order/order' }); }, 1500); }
    });
  },
});
