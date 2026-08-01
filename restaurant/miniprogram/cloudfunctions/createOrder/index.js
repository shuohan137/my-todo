// 云函数：createOrder - 创建订单
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async (event, context) => {
  const db = cloud.database();
  const wxContext = cloud.getWXContext();
  const { items, totalPrice, mode, tableNo, address, remark } = event;

  try {
    const order = {
      userId: wxContext.OPENID,
      items,
      totalPrice,
      mode: mode || 'dine_in',
      tableNo: tableNo || '',
      address: address || null,
      remark: remark || '',
      status: 'paid', // 模拟已支付
      createTime: db.serverDate(),
    };

    const result = await db.collection('orders').add({ data: order });
    return { code: 0, data: { orderId: result._id } };
  } catch (err) {
    return { code: -1, msg: err.message };
  }
};
