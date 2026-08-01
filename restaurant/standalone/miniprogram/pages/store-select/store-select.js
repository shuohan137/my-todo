// 门店选择页
var mockData = require('../../utils/mock-data');
var cart = require('../../utils/cart');

Page({
  data: {
    stores: [],
  },

  onLoad: function() {
    var stores = mockData.getStores();
    this.setData({ stores: stores });
  },

  onSelectStore: function(e) {
    var storeId = e.currentTarget.dataset.id;
    var store = mockData.getStoreById(storeId);
    if (!store) return;

    var app = getApp();

    // 检查购物车冲突
    if (cart.checkStoreConflict(storeId)) {
      wx.showModal({
        title: '切换门店',
        content: '切换门店将清空当前购物车中的菜品，确定要切换吗？',
        success: function(res) {
          if (res.confirm) {
            cart.clearCart();
            app.switchStore(store);
            app.refreshCart();
            wx.switchTab({ url: '/pages/index/index' });
          }
        }
      });
    } else {
      app.switchStore(store);
      wx.switchTab({ url: '/pages/index/index' });
    }
  },
});
