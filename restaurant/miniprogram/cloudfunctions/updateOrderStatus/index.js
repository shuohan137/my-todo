// 云函数：updateOrderStatus - 更新订单状态（含状态机校验）
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

// 状态机转换表
const STATUS_MACHINE = {
  'paid': ['accepted', 'cancelled'],           // 待接单 -> 接单/拒单
  'accepted': ['ready'],                       // 制作中 -> 制作完成
  'ready': ['delivering', 'completed'],        // 待取餐 -> 配送中/已完成(堂食)
  'delivering': ['completed'],                 // 配送中 -> 已完成
};

exports.main = async (event, context) => {
  const db = cloud.database();
  const { orderId, newStatus } = event;

  if (!orderId || !newStatus) {
    return { code: -1, msg: '参数不完整' };
  }

  try {
    // 查询当前订单
    const orderRes = await db.collection('orders').doc(orderId).get();
    const order = orderRes.data;

    if (!order) {
      return { code: -1, msg: '订单不存在' };
    }

    // 状态机校验
    const allowedStatuses = STATUS_MACHINE[order.status];
    if (!allowedStatuses || !allowedStatuses.includes(newStatus)) {
      return {
        code: -1,
        msg: `不能从"${order.status}"状态变更为"${newStatus}"状态`,
      };
    }

    // 更新状态
    await db.collection('orders').doc(orderId).update({
      data: {
        status: newStatus,
        updateTime: db.serverDate(),
      },
    });

    return { code: 0, msg: '状态更新成功' };
  } catch (err) {
    return { code: -1, msg: err.message };
  }
};
