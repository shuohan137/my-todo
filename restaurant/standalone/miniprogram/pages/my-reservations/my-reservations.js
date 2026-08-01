// 我的预约页
var mockData = require('../../utils/mock-data');

Page({
  data: {
    reservations: [],
    hasStore: false,
  },

  onLoad: function() { this.loadData(); },
  onShow: function() { this.loadData(); },

  loadData: function() {
    var app = getApp();
    var storeId = app.globalData.currentStore ? app.globalData.currentStore._id : '';
    var reservations = mockData.getReservations(storeId);

    // 如果当前门店没有预约，也加载所有门店的
    if (reservations.length === 0 && !storeId) {
      var allReservations = wx.getStorageSync('reservations') || [];
      reservations = allReservations.sort(function(a, b) {
        return new Date(b.createTime) - new Date(a.createTime);
      });
    }

    this.setData({
      reservations: reservations,
      hasStore: !!storeId,
    });
  },

  // 取消预约
  onCancelReservation: function(e) {
    var id = e.currentTarget.dataset.id;
    var self = this;
    wx.showModal({
      title: '取消预约',
      content: '确定要取消该预约吗？',
      success: function(res) {
        if (res.confirm) {
          var reservations = wx.getStorageSync('reservations') || [];
          var idx = reservations.findIndex(function(r) { return r._id === id; });
          if (idx >= 0) {
            reservations[idx].status = 'cancelled';
            wx.setStorageSync('reservations', reservations);
            wx.showToast({ title: '已取消', icon: 'success' });
            self.loadData();
          }
        }
      },
    });
  },
});
