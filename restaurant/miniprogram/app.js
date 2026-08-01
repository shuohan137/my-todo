const cloud = require('./utils/cloud');
const cart = require('./utils/cart');

App({
  onLaunch() {
    // 初始化云开发
    cloud.init();

    // 加载购物车数据
    const cartData = cart.getCartSummary();
    this.globalData.cartItems = cartData.items;
    this.globalData.totalCount = cartData.totalCount;
    this.globalData.totalPrice = cartData.totalPrice;

    // 获取系统信息
    const systemInfo = wx.getSystemInfoSync();
    this.globalData.statusBarHeight = systemInfo.statusBarHeight;
    this.globalData.windowHeight = systemInfo.windowHeight;

    // 检查登录状态
    this.checkLogin();
  },

  // 全局数据
  globalData: {
    cartItems: [],
    totalCount: 0,
    totalPrice: 0,
    userInfo: null,
    isLogin: false,
    orderMode: 'dine_in', // 'dine_in' | 'takeout'
    statusBarHeight: 0,
    windowHeight: 0,
  },

  // 刷新购物车数据
  refreshCart() {
    const summary = cart.getCartSummary();
    this.globalData.cartItems = summary.items;
    this.globalData.totalCount = summary.totalCount;
    this.globalData.totalPrice = summary.totalPrice;
  },

  // 检查登录
  checkLogin() {
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      this.globalData.userInfo = userInfo;
      this.globalData.isLogin = true;
    }
  },

  // 设置订单模式
  setOrderMode(mode) {
    this.globalData.orderMode = mode;
  },
});
