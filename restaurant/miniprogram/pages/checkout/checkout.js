// 订单确认页
const cart = require('../../utils/cart');
const cloud = require('../../utils/cloud');

Page({
  data: {
    cartItems: [],
    totalPrice: 0,
    orderMode: 'dine_in',

    // 配送费
    deliveryFee: 500,  // 5元
    packingFee: 0,     // 打包费

    // 堂食
    tableNo: '',

    // 外卖
    selectedAddress: null,
    hasAddress: false,

    // 备注
    remark: '',

    // 费用明细
    subtotal: 0,
    finalTotal: 0,

    // 是否正在提交
    submitting: false,
  },

  onLoad() {
    const app = getApp();
    const mode = app.globalData.orderMode;
    this.setData({ orderMode: mode });
    this.loadCart();
    this.loadAddress();
  },

  onShow() {
    this.loadCart();
    this.loadAddress();
  },

  loadCart() {
    const summary = cart.getCartSummary();
    const packingFee = summary.totalCount * 100; // 每件1元打包费

    let finalTotal = summary.totalPrice;
    if (this.data.orderMode === 'takeout') {
      finalTotal += this.data.deliveryFee + packingFee;
    }

    this.setData({
      cartItems: summary.items,
      totalPrice: summary.totalPrice,
      subtotal: summary.totalPrice,
      packingFee,
      finalTotal,
    });
  },

  loadAddress() {
    // Mock - 后续从云数据库加载
    const addresses = wx.getStorageSync('addresses') || [];
    const defaultAddr = addresses.find(a => a.isDefault) || addresses[0];
    if (defaultAddr) {
      this.setData({
        selectedAddress: defaultAddr,
        hasAddress: true,
      });
    }
  },

  // 切换就餐方式
  onModeChange(e) {
    const mode = e.currentTarget.dataset.mode;
    this.setData({ orderMode: mode });
    this.loadCart();
  },

  // 输入桌号
  onTableNoInput(e) {
    this.setData({ tableNo: e.detail.value });
  },

  // 选择地址
  onSelectAddress() {
    wx.navigateTo({ url: '/pages/address/address?select=1' });
  },

  // 输入备注
  onRemarkInput(e) {
    this.setData({ remark: e.detail.value });
  },

  // 提交订单（模拟支付）
  onSubmitOrder() {
    // 校验
    if (this.data.orderMode === 'dine_in' && !this.data.tableNo.trim()) {
      wx.showToast({ title: '请输入桌号', icon: 'none' });
      return;
    }
    if (this.data.orderMode === 'takeout' && !this.data.selectedAddress) {
      wx.showToast({ title: '请选择收货地址', icon: 'none' });
      return;
    }

    this.setData({ submitting: true });

    // 模拟支付弹窗
    wx.showModal({
      title: '确认支付',
      content: `应付金额：¥${(this.data.finalTotal / 100).toFixed(2)}`,
      confirmText: '立即支付',
      success: (res) => {
        if (res.confirm) {
          this.createOrder();
        } else {
          this.setData({ submitting: false });
        }
      },
    });
  },

  // 创建订单
  createOrder() {
    const orderData = {
      items: this.data.cartItems.map(item => ({
        dishId: item.dishId,
        name: item.name,
        specKey: item.specKey,
        specText: item.specText,
        price: item.price,
        quantity: item.quantity,
      })),
      totalPrice: this.data.finalTotal,
      mode: this.data.orderMode,
      tableNo: this.data.tableNo,
      address: this.data.selectedAddress,
      remark: this.data.remark,
      status: 'paid', // 模拟支付成功
      createTime: new Date().toISOString(),
    };

    // Mock创建订单 - 存储到本地
    const orders = wx.getStorageSync('orders') || [];
    orderData._id = 'order_' + Date.now();
    orders.unshift(orderData);
    wx.setStorageSync('orders', orders);

    // 清空购物车
    cart.clearCart();
    getApp().refreshCart();

    this.setData({ submitting: false });

    wx.showToast({
      title: '下单成功',
      icon: 'success',
      duration: 1500,
      success: () => {
        setTimeout(() => {
          wx.redirectTo({
            url: `/pages/order-detail/order-detail?id=${orderData._id}`,
          });
        }, 1500);
      },
    });
  },
});
