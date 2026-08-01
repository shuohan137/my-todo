// 云函数：getOrders - 查询订单列表
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async (event, context) => {
  const db = cloud.database();
  const wxContext = cloud.getWXContext();
  const { status, page = 1, pageSize = 20 } = event;

  try {
    let query = db.collection('orders');

    // 用户端：只查自己的订单
    query = query.where({ userId: wxContext.OPENID });

    // 按状态筛选
    if (status) {
      if (status === 'active') {
        query = query.where({
          userId: wxContext.OPENID,
          status: db.command.in(['paid', 'accepted', 'ready', 'delivering']),
        });
      } else if (status === 'completed') {
        query = query.where({
          userId: wxContext.OPENID,
          status: db.command.in(['completed', 'cancelled']),
        });
      }
    }

    const total = await query.count();
    const result = await query
      .orderBy('createTime', 'desc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get();

    return {
      code: 0,
      data: {
        orders: result.data,
        total: total.total,
        page,
        pageSize,
      },
    };
  } catch (err) {
    return { code: -1, msg: err.message };
  }
};
