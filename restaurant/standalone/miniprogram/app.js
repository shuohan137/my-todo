var cart = require('./utils/cart');
var mockData = require('./utils/mock-data');

App({
  onLaunch: function() {
    var cartData = cart.getCartSummary();
    this.globalData.cartItems = cartData.items;
    this.globalData.totalCount = cartData.totalCount;
    this.globalData.totalPrice = cartData.totalPrice;

    var windowInfo = wx.getWindowInfo();
    this.globalData.statusBarHeight = windowInfo.statusBarHeight;
    this.globalData.windowHeight = windowInfo.windowHeight;

    // 恢复上次选择的门店
    var savedStore = wx.getStorageSync('currentStore');
    if (savedStore) {
      this.globalData.currentStore = savedStore;
    }

    this.checkLogin();
  },

  globalData: {
    cartItems: [], totalCount: 0, totalPrice: 0,
    userInfo: null, isLogin: false,
    orderMode: 'dine_in', statusBarHeight: 0, windowHeight: 0,
    selectedAddress: null,
    currentStore: null
  },

  refreshCart: function() {
    var summary = cart.getCartSummary();
    this.globalData.cartItems = summary.items;
    this.globalData.totalCount = summary.totalCount;
    this.globalData.totalPrice = summary.totalPrice;
  },

  checkLogin: function() {
    var userInfo = wx.getStorageSync('userInfo');
    if (userInfo) { this.globalData.userInfo = userInfo; this.globalData.isLogin = true; }
  },

  setOrderMode: function(mode) { this.globalData.orderMode = mode; },

  // 切换门店
  switchStore: function(store) {
    this.globalData.currentStore = store;
    wx.setStorageSync('currentStore', store);
  }
});
