// 云开发初始化
const cloud = {
  // 云开发环境ID（需要在微信云开发控制台创建环境后填入）
  envId: 'your-env-id',
  isInit: false,

  init() {
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力');
      return;
    }
    wx.cloud.init({
      env: this.envId,
      traceUser: true,
    });
    this.isInit = true;
  },

  // 获取数据库引用
  db() {
    return wx.cloud.database();
  },

  // 调用云函数
  async callFunction(name, data = {}) {
    try {
      const res = await wx.cloud.callFunction({ name, data });
      return res.result;
    } catch (err) {
      console.error(`云函数 ${name} 调用失败:`, err);
      throw err;
    }
  },
};

module.exports = cloud;
