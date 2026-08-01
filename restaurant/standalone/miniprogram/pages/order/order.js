// 订单中心 — 多门店版
var mockData = require('../../utils/mock-data');

Page({
  data: {
    orders: [],
    storeName: '',
  },

  onLoad: function() { this.loadOrders(); },

  onShow: function() {
    var app = getApp();
    if (app.globalData.currentStore) {
      this.setData({ storeName: app.globalData.currentStore.shortName });
    }
    this.loadOrders();
  },

  loadOrders: function() {
    var app = getApp();
    var storeId = app.globalData.currentStore ? app.globalData.currentStore._id : '';
    var orders = mockData.getOrders(storeId, 'all');
    this.setData({ orders: orders });
  },

  onOrderTap: function(e) {
    var order = e.currentTarget.dataset.order;
    wx.navigateTo({ url: '/pages/order-detail/order-detail?id=' + order._id });
  },

  onReorder: function() { wx.navigateTo({ url: '/pages/index/index' }); },
});
