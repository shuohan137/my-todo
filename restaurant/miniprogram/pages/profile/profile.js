// 个人中心
Page({
  data: {
    userInfo: null,
    isLogin: false,
  },

  onLoad() {
    this.checkLogin();
  },

  onShow() {
    this.checkLogin();
  },

  checkLogin() {
    const app = getApp();
    this.setData({
      userInfo: app.globalData.userInfo,
      isLogin: app.globalData.isLogin,
    });
  },

  // 微信授权登录
  onGetUserInfo(e) {
    if (e.detail.userInfo) {
      const userInfo = e.detail.userInfo;
      getApp().globalData.userInfo = userInfo;
      getApp().globalData.isLogin = true;
      wx.setStorageSync('userInfo', userInfo);
      this.setData({ userInfo, isLogin: true });
      wx.showToast({ title: '登录成功', icon: 'success' });
    }
  },

  // 获取手机号（练习）
  onGetPhone(e) {
    console.log('获取手机号:', e.detail);
  },

  // 地址管理
  onAddressManage() {
    wx.navigateTo({ url: '/pages/address/address' });
  },

  // 联系客服
  onContact() {
    wx.showModal({
      title: '联系我们',
      content: '客服电话：400-123-4567\n营业时间：09:00-22:00',
      showCancel: false,
    });
  },

  // 关于我们
  onAbout() {
    wx.showModal({
      title: '关于美味餐厅',
      content: '美味餐厅 v1.0.0\n用心做好每一餐',
      showCancel: false,
    });
  },
});
