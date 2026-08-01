// 订单详情 — 多门店版
var mockData = require('../../utils/mock-data');

Page({
  data: { order: null, orderId: '' },

  onLoad: function(options) {
    this.setData({ orderId: options.id });
    var order = mockData.getOrderById(options.id);
    if (order) this.setData({ order: order });
    else { wx.showToast({ title: '订单不存在', icon: 'none' }); setTimeout(function() { wx.navigateBack(); }, 1500); }
  },

  onCancelOrder: function() {
    var self = this;
    wx.showModal({
      title: '取消订单', content: '确定要取消该订单吗？',
      success: function(res) {
        if (res.confirm) {
          mockData.updateOrderStatus(self.data.orderId, 'cancelled');
          self.setData({ order: mockData.getOrderById(self.data.orderId) });
          wx.showToast({ title: '订单已取消', icon: 'success' });
        }
      }
    });
  },
});
