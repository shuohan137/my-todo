// 订单中心
const cloud = require('../../utils/cloud');
const util = require('../../utils/util');

Page({
  data: {
    currentTab: 'all', // all | active | completed
    orders: [],
    filteredOrders: [],
  },

  onLoad() {
    this.loadOrders();
  },

  onShow() {
    this.loadOrders();
  },

  loadOrders() {
    // Mock数据 - 后续替换为云数据库查询
    const mockOrders = [
      {
        _id: 'o1',
        items: [
          { name: '红烧排骨饭', quantity: 1, price: 2800 },
          { name: '冰柠茶(大杯)', quantity: 2, price: 1400 },
        ],
        totalPrice: 5600,
        mode: 'dine_in',
        tableNo: 'A05',
        remark: '',
        status: 'paid',
        createTime: Date.now() - 600000,
      },
      {
        _id: 'o2',
        items: [
          { name: '麻辣香锅(中辣)', quantity: 1, price: 3800 },
          { name: '珍珠奶茶(加冰/中杯)', quantity: 1, price: 1200 },
        ],
        totalPrice: 5000,
        mode: 'takeout',
        address: { name: '张三', phone: '13800138000', detail: 'xx小区3栋501' },
        remark: '不要香菜',
        status: 'completed',
        createTime: Date.now() - 86400000,
      },
      {
        _id: 'o3',
        items: [
          { name: '酸辣粉(特辣)', quantity: 1, price: 1800 },
          { name: '炸鸡翅(大份)', quantity: 1, price: 2200 },
          { name: '提拉米苏', quantity: 1, price: 2200 },
        ],
        totalPrice: 6200,
        mode: 'dine_in',
        tableNo: 'B12',
        remark: '',
        status: 'accepted',
        createTime: Date.now() - 1800000,
      },
    ];

    const activeStatuses = ['pending', 'paid', 'accepted', 'ready', 'delivering'];
    let filtered = mockOrders;
    if (this.data.currentTab === 'active') {
      filtered = mockOrders.filter(o => activeStatuses.includes(o.status));
    } else if (this.data.currentTab === 'completed') {
      filtered = mockOrders.filter(o => o.status === 'completed' || o.status === 'cancelled');
    }

    this.setData({ orders: filtered });
  },

  // 切换Tab
  onTabChange(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ currentTab: tab });
    this.loadOrders();
  },

  // 查看订单详情
  onOrderTap(e) {
    const order = e.currentTarget.dataset.order;
    wx.navigateTo({
      url: `/pages/order-detail/order-detail?id=${order._id}`,
    });
  },

  // 取消订单
  onCancelOrder(e) {
    const orderId = e.currentTarget.dataset.id;
    wx.showModal({
      title: '取消订单',
      content: '确定要取消该订单吗？',
      success: (res) => {
        if (res.confirm) {
          // TODO: 调用云函数取消订单
          wx.showToast({ title: '订单已取消', icon: 'success' });
          this.loadOrders();
        }
      },
    });
  },

  // 再去一单
  onReorder(e) {
    wx.switchTab({ url: '/pages/index/index' });
  },
});
