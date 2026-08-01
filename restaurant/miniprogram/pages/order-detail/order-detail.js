// 订单详情
const util = require('../../utils/util');

Page({
  data: {
    order: null,
    orderId: '',
  },

  onLoad(options) {
    this.setData({ orderId: options.id });
    this.loadOrder();
  },

  loadOrder() {
    // Mock - 从本地存储或云数据库加载
    const orders = wx.getStorageSync('orders') || [];

    // 也合并mock数据查询
    const mockOrders = [
      {
        _id: 'o1',
        items: [
          { dishId: 'd1', name: '红烧排骨饭', quantity: 1, price: 2800, specKey: '', specText: '' },
          { dishId: 'd6', name: '冰柠茶', quantity: 2, price: 1400, specKey: '大杯', specText: '大杯' },
        ],
        totalPrice: 5600,
        mode: 'dine_in',
        tableNo: 'A05',
        remark: '',
        status: 'paid',
        createTime: new Date(Date.now() - 600000).toISOString(),
      },
      {
        _id: 'o2',
        items: [
          { dishId: 'd2', name: '麻辣香锅', quantity: 1, price: 3800, specKey: '中辣', specText: '中辣' },
          { dishId: 'd7', name: '珍珠奶茶', quantity: 1, price: 1200, specKey: '加冰_中杯', specText: '加冰 / 中杯' },
        ],
        totalPrice: 5000,
        mode: 'takeout',
        address: { name: '张三', phone: '13800138000', detail: 'xx小区3栋501' },
        remark: '不要香菜',
        status: 'completed',
        createTime: new Date(Date.now() - 86400000).toISOString(),
      },
    ];

    const allOrders = [...orders, ...mockOrders];
    const order = allOrders.find(o => o._id === this.data.orderId);

    if (order) {
      this.setData({ order });
    } else {
      wx.showToast({ title: '订单不存在', icon: 'none' });
      setTimeout(() => wx.navigateBack(), 1500);
    }
  },

  // 取消订单
  onCancelOrder() {
    wx.showModal({
      title: '取消订单',
      content: '确定要取消该订单吗？',
      success: (res) => {
        if (res.confirm) {
          const order = this.data.order;
          order.status = 'cancelled';
          this.setData({ order });
          wx.showToast({ title: '订单已取消', icon: 'success' });
        }
      },
    });
  },

  // 获取状态进度
  getStatusSteps(status) {
    const steps = [
      { key: 'paid', label: '已下单' },
      { key: 'accepted', label: '商家接单' },
      { key: 'ready', label: '制作完成' },
      { key: 'completed', label: '已完成' },
    ];
    if (status === 'cancelled') {
      return [{ key: 'cancelled', label: '已取消', active: true }];
    }
    return steps;
  },
});
