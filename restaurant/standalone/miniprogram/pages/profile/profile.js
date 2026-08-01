// 个人中心 — 多门店版
var mockData = require('../../utils/mock-data');
var util = require('../../utils/util');

Page({
  data: {
    userInfo: null,
    isLogin: false,
    reservations: [],
    storeName: '',
  },

  onLoad: function() { this.checkLogin(); },

  onShow: function() {
    this.checkLogin();
    this.loadReservations();
  },

  checkLogin: function() {
    var app = getApp();
    this.setData({ userInfo: app.globalData.userInfo, isLogin: app.globalData.isLogin });
    if (app.globalData.currentStore) {
      this.setData({ storeName: app.globalData.currentStore.shortName });
    }
  },

  loadReservations: function() {
    var app = getApp();
    var storeId = app.globalData.currentStore ? app.globalData.currentStore._id : '';
    var reservations = mockData.getReservations(storeId);
    this.setData({ reservations: reservations.slice(0, 5) }); // 最近5条
  },

  onGetUserInfo: function(e) {
    if (e.detail.userInfo) {
      var userInfo = e.detail.userInfo;
      getApp().globalData.userInfo = userInfo;
      getApp().globalData.isLogin = true;
      wx.setStorageSync('userInfo', userInfo);
      this.setData({ userInfo: userInfo, isLogin: true });
    }
  },

  onNavTo: function(e) {
    var page = e.currentTarget.dataset.page;
    if (page === 'orders') wx.switchTab({ url: '/pages/order/order' });
    else if (page === 'reservations') wx.navigateTo({ url: '/pages/my-reservations/my-reservations' });
    else if (page === 'store-select') wx.navigateTo({ url: '/pages/store-select/store-select' });
    else if (page === 'address') wx.navigateTo({ url: '/pages/address/address' });
    else if (page === 'about') {
      var app = getApp();
      var storeName = app.globalData.currentStore ? app.globalData.currentStore.name : '老街味道';
      wx.showModal({ title: '关于', content: storeName + '\n品牌官方小程序 v2.0', showCancel: false });
    }
  },

  onResetData: function() {
    var self = this;
    wx.showModal({
      title: '重置数据', content: '将恢复默认数据并清空订单，确定？',
      success: function(res) {
        if (res.confirm) {
          mockData.resetMockData();
          wx.showToast({ title: '数据已重置', icon: 'success' });
        }
      }
    });
  },
});
