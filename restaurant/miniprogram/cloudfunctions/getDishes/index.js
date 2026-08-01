// 云函数：getDishes - 查询菜品列表
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async (event, context) => {
  const db = cloud.database();
  const { categoryId } = event;

  try {
    let query = db.collection('dishes').where({ isOnSale: true });
    if (categoryId) {
      query = query.where({ categoryId });
    }
    const result = await query.orderBy('sales', 'desc').get();
    return { code: 0, data: result.data };
  } catch (err) {
    return { code: -1, msg: err.message };
  }
};
