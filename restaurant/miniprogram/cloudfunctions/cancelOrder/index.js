// 云函数：cancelOrder - 取消订单
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async (event, context) => {
  const db = cloud.database();
  const wxContext = cloud.getWXContext();
  const { orderId } = event;

  try {
    const orderRes = await db.collection('orders').doc(orderId).get();
    const order = orderRes.data;

    if (!order) {
      return { code: -1, msg: '订单不存在' };
    }

    // 仅"已支付(待接单)"状态可以取消
    if (order.status !== 'paid') {
      return { code: -1, msg: '当前状态不可取消订单' };
    }

    // 校验是否是订单本人
    if (order.userId !== wxContext.OPENID) {
      return { code: -1, msg: '无权操作此订单' };
    }

    await db.collection('orders').doc(orderId).update({
      data: {
        status: 'cancelled',
        cancelTime: db.serverDate(),
      },
    });

    return { code: 0, msg: '订单已取消' };
  } catch (err) {
    return { code: -1, msg: err.message };
  }
};
