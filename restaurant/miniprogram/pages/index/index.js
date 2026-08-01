// 首页/点餐页
const cart = require('../../utils/cart');
const util = require('../../utils/util');

Page({
  data: {
    // 门店信息
    storeInfo: {
      name: '美味餐厅',
      logo: '',
      openTime: '09:00',
      closeTime: '22:00',
      isOpen: true,
    },

    // 点餐模式：dine_in / takeout
    orderMode: 'dine_in',

    // 分类
    categories: [],
    activeCategoryId: '',

    // 菜品
    allDishes: [],
    filteredDishes: [],

    // 购物车
    cartItems: [],
    totalCount: 0,
    totalPrice: 0,

    // 规格弹窗
    showSpecPopup: false,
    currentDish: null,

    // 滚动相关
    scrollToId: '',
  },

  onLoad() {
    this.checkStoreStatus();
    this.loadCategories();
    this.loadDishes();
    this.refreshCart();
  },

  onShow() {
    this.refreshCart();
  },

  // 检查门店营业状态
  checkStoreStatus() {
    const now = new Date();
    const hour = now.getHours();
    const min = now.getMinutes();
    const current = hour * 60 + min;
    const open = 9 * 60;  // 09:00
    const close = 22 * 60; // 22:00
    const isOpen = current >= open && current < close;
    this.setData({
      'storeInfo.isOpen': isOpen,
    });
  },

  // 加载分类
  loadCategories() {
    // Mock数据 - 后续替换为云数据库查询
    const categories = [
      { _id: 'cat1', name: '热销推荐', sort: 1 },
      { _id: 'cat2', name: '主食', sort: 2 },
      { _id: 'cat3', name: '小吃', sort: 3 },
      { _id: 'cat4', name: '饮品', sort: 4 },
      { _id: 'cat5', name: '甜品', sort: 5 },
    ];
    this.setData({
      categories,
      activeCategoryId: categories[0]._id,
    });
  },

  // 加载菜品
  loadDishes() {
    // Mock数据 - 后续替换为云数据库查询
    const dishes = [
      { _id: 'd1', name: '红烧排骨饭', image: '', price: 2800, categoryId: 'cat2', sales: 328, isOnSale: true, specs: [], skuPrices: {} },
      { _id: 'd2', name: '麻辣香锅', image: '', price: 3800, categoryId: 'cat1', sales: 556, isOnSale: true,
        specs: [{ name: '辣度', options: ['微辣', '中辣', '特辣'] }],
        skuPrices: { '微辣': 3800, '中辣': 3800, '特辣': 4000 },
      },
      { _id: 'd3', name: '番茄鸡蛋面', image: '', price: 1800, categoryId: 'cat2', sales: 289, isOnSale: true, specs: [], skuPrices: {} },
      { _id: 'd4', name: '炸鸡翅', image: '', price: 1500, categoryId: 'cat3', sales: 432, isOnSale: true,
        specs: [{ name: '份量', options: ['小份', '大份'] }],
        skuPrices: { '小份': 1500, '大份': 2200 },
      },
      { _id: 'd5', name: '薯条', image: '', price: 1200, categoryId: 'cat3', sales: 298, isOnSale: true, specs: [], skuPrices: {} },
      { _id: 'd6', name: '冰柠茶', image: '', price: 1000, categoryId: 'cat4', sales: 621, isOnSale: true,
        specs: [{ name: '规格', options: ['中杯', '大杯'] }],
        skuPrices: { '中杯': 1000, '大杯': 1400 },
      },
      { _id: 'd7', name: '珍珠奶茶', image: '', price: 1200, categoryId: 'cat4', sales: 489, isOnSale: true,
        specs: [{ name: '温度', options: ['常温', '加冰'] }, { name: '规格', options: ['中杯', '大杯'] }],
        skuPrices: { '常温_中杯': 1200, '常温_大杯': 1600, '加冰_中杯': 1200, '加冰_大杯': 1600 },
      },
      { _id: 'd8', name: '提拉米苏', image: '', price: 2200, categoryId: 'cat5', sales: 156, isOnSale: true, specs: [], skuPrices: {} },
      { _id: 'd9', name: '宫保鸡丁盖饭', image: '', price: 2500, categoryId: 'cat2', sales: 367, isOnSale: true, specs: [], skuPrices: {} },
      { _id: 'd10', name: '酸辣粉', image: '', price: 1600, categoryId: 'cat1', sales: 502, isOnSale: true,
        specs: [{ name: '辣度', options: ['不辣', '微辣', '中辣', '特辣'] }],
        skuPrices: { '不辣': 1600, '微辣': 1600, '中辣': 1600, '特辣': 1800 },
      },
    ];
    this.setData({ allDishes: dishes });
    this.filterDishes();
  },

  // 根据分类筛选菜品
  filterDishes() {
    const { allDishes, activeCategoryId } = this.data;
    const filtered = allDishes.filter(d => d.categoryId === activeCategoryId);
    this.setData({ filteredDishes: filtered });
  },

  // 切换分类
  onCategoryTap(e) {
    const categoryId = e.currentTarget.dataset.id;
    this.setData({
      activeCategoryId: categoryId,
      scrollToId: `cat-${categoryId}`,
    });
    this.filterDishes();
  },

  // 切换点餐模式
  onModeSwitch(e) {
    const mode = e.currentTarget.dataset.mode;
    this.setData({ orderMode: mode });
    getApp().setOrderMode(mode);
  },

  // 点击加号 - 加入购物车
  onAddToCart(e) {
    const dish = e.currentTarget.dataset.dish;

    // 如果有规格，弹出规格选择弹窗
    if (dish.specs && dish.specs.length > 0) {
      this.setData({
        showSpecPopup: true,
        currentDish: dish,
      });
    } else {
      // 无规格直接加入
      cart.addToCart(dish, '', '', dish.price, 1);
      wx.showToast({ title: '已加入购物车', icon: 'success', duration: 1000 });
      this.refreshCart();
    }
  },

  // 规格弹窗确认
  onSpecConfirm(e) {
    const { dish, specKey, specText, price, quantity } = e.detail;
    cart.addToCart(dish, specKey, specText, price, quantity);
    this.setData({ showSpecPopup: false, currentDish: null });
    wx.showToast({ title: '已加入购物车', icon: 'success', duration: 1000 });
    this.refreshCart();
  },

  // 规格弹窗关闭
  onSpecClose() {
    this.setData({ showSpecPopup: false, currentDish: null });
  },

  // 刷新购物车
  refreshCart() {
    const summary = cart.getCartSummary();
    this.setData({
      cartItems: summary.items,
      totalCount: summary.totalCount,
      totalPrice: summary.totalPrice,
    });
  },

  // 点击购物车栏 - 跳转购物车页
  onCartBarTap() {
    if (this.data.totalCount === 0) return;
    wx.switchTab({ url: '/pages/cart/cart' });
  },
});
