// 首页/点餐页 — 多门店版（堂食+外卖模式）
var cart = require('../../utils/cart');
var mockData = require('../../utils/mock-data');

Page({
  data: {
    storeInfo: null,
    categories: [],
    activeCategoryId: '',
    allDishes: [],
    cartItems: [],
    totalCount: 0,
    totalPrice: 0,
    showSpecPopup: false,
    currentDish: null,
    scrollIntoCategory: '',
    hasStore: false,

    // 点餐模式: 'dine_in' | 'takeout'
    orderMode: 'dine_in',

    // 桌位信息
    tables: [],
    hasFreeTable: false,
    freeTableCount: 0,
  },

  onLoad: function() { this.checkStore(); },

  onShow: function() {
    this.checkStore();
    var app = getApp();
    if (this.data.hasStore && app.globalData.currentStore) {
      this.loadData();
      this.refreshCart();
      this.loadTables();
      // 恢复全局订单模式
      if (app.globalData.orderMode) {
        this.setData({ orderMode: app.globalData.orderMode });
      }
    }
  },

  checkStore: function() {
    var app = getApp();
    var store = app.globalData.currentStore;
    if (!store) { wx.redirectTo({ url: '/pages/store-select/store-select' }); return; }
    this.setData({ storeInfo: store, hasStore: true });
    wx.setNavigationBarTitle({ title: store.name });
  },

  loadData: function() {
    var app = getApp();
    var storeId = app.globalData.currentStore._id;
    var categories = mockData.getCategories();
    var dishes = mockData.getDishes(storeId);
    this.setData({
      categories: categories,
      allDishes: dishes,
      activeCategoryId: categories[0] ? categories[0]._id : ''
    });
  },

  // 加载桌位数据
  loadTables: function() {
    var app = getApp();
    var storeId = app.globalData.currentStore._id;
    var tables = mockData.getTables(storeId);
    var freeCount = tables.filter(function(t) { return t.status === 'free'; }).length;
    var hasFree = freeCount > 0;
    this.setData({
      tables: tables,
      hasFreeTable: hasFree,
      freeTableCount: freeCount
    });
  },

  // 切换点餐模式
  onModeSwitch: function(e) {
    var mode = e.currentTarget.dataset.mode;
    this.setData({ orderMode: mode });
    getApp().setOrderMode(mode);
  },

  // 去预订餐位
  onReserve: function() {
    wx.navigateTo({ url: '/pages/reserve/reserve' });
  },

  onCategoryTap: function(e) {
    var categoryId = e.currentTarget.dataset.id;
    this.setData({ activeCategoryId: categoryId, scrollIntoCategory: categoryId });
    var self = this;
    setTimeout(function() { self.setData({ scrollIntoCategory: '' }); }, 300);
  },

  onAddToCart: function(e) {
    var dish = e.currentTarget.dataset.dish;
    var app = getApp();
    if (dish.specs && dish.specs.length > 0) {
      this.setData({ showSpecPopup: true, currentDish: dish });
    } else {
      cart.addToCart(dish, '', '', dish.price, 1, app.globalData.currentStore._id);
      wx.showToast({ title: '已加入购物车', icon: 'success', duration: 1000 });
      this.refreshCart();
    }
  },

  onDecreaseDish: function(e) {
    var dish = e.currentTarget.dataset.dish;
    var items = this.data.cartItems;
    var item = items.find(function(ci) { return ci.dishId === dish._id; });
    if (item) {
      if (item.quantity <= 1) cart.removeFromCart(dish._id, item.specKey);
      else cart.updateQuantity(dish._id, item.specKey, item.quantity - 1);
      this.refreshCart();
    }
  },

  onSpecConfirm: function(e) {
    var app = getApp();
    var d = e.detail;
    cart.addToCart(d.dish, d.specKey, d.specText, d.price, d.quantity, app.globalData.currentStore._id);
    this.setData({ showSpecPopup: false, currentDish: null });
    wx.showToast({ title: '已加入购物车', icon: 'success', duration: 1000 });
    this.refreshCart();
  },

  onSpecClose: function() { this.setData({ showSpecPopup: false, currentDish: null }); },

  refreshCart: function() {
    var summary = cart.getCartSummary();
    this.setData({ cartItems: summary.items, totalCount: summary.totalCount, totalPrice: summary.totalPrice });
  },

  goCart: function() {
    if (this.data.totalCount === 0) return;
    wx.navigateTo({ url: '/pages/cart/cart' });
  },

  onSwitchStore: function() {
    wx.navigateTo({ url: '/pages/store-select/store-select?from=menu' });
  },
});
