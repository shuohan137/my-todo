// Mock 数据 — 多门店版

var STORAGE_KEYS = { DISHES: 'mock_dishes', CATEGORIES: 'mock_categories', ORDERS: 'mock_orders' };

// ============ 门店数据 ============
var DEFAULT_STORES = [
  {
    _id: 'store_chaoyang',
    name: '老街味道·朝阳大悦城店',
    shortName: '朝阳大悦城',
    logo: '',
    rating: '4.9',
    monthlySales: '8,200+',
    deliveryTime: '约 25 分钟',
    minOrder: 15,
    address: '北京市朝阳区朝阳大悦城B1-052',
    phone: '010-5888-1101',
    openTime: '09:00',
    closeTime: '22:00',
    tags: ['特色招牌', '极速配送'],
    notices: ['🎉 满38减5', '🚀 极速配送', '✅ 食安认证']
  },
  {
    _id: 'store_haidian',
    name: '老街味道·中关村店',
    shortName: '中关村',
    logo: '',
    rating: '4.7',
    monthlySales: '6,500+',
    deliveryTime: '约 30 分钟',
    minOrder: 20,
    address: '北京市海淀区中关村大街1号中关村广场B2',
    phone: '010-5888-1102',
    openTime: '10:00',
    closeTime: '21:30',
    tags: ['科技园食堂', '学生优惠'],
    notices: ['🎓 凭学生证9折', '💻 免费WiFi', '🍱 工作日午餐特惠']
  },
  {
    _id: 'store_xicheng',
    name: '老街味道·金融街店',
    shortName: '金融街',
    logo: '',
    rating: '4.8',
    monthlySales: '5,100+',
    deliveryTime: '约 35 分钟',
    minOrder: 25,
    address: '北京市西城区金融街购物中心3F-301',
    phone: '010-5888-1103',
    openTime: '08:30',
    closeTime: '21:00',
    tags: ['商务简餐', '私人包厢'],
    notices: ['💼 午市商务套餐', '🍷 红酒买一送一', '🅿️ 免费停车2小时']
  },
  {
    _id: 'store_dongcheng',
    name: '老街味道·簋街店',
    shortName: '簋街',
    logo: '',
    rating: '4.6',
    monthlySales: '9,300+',
    deliveryTime: '约 20 分钟',
    minOrder: 15,
    address: '北京市东城区簋街88号',
    phone: '010-5888-1104',
    openTime: '11:00',
    closeTime: '03:00',
    tags: ['深夜食堂', '宵夜首选'],
    notices: ['🌙 深夜不打烊', '🍺 啤酒买二送一', '🔥 网红打卡店']
  }
];

// ============ 分类 ============
var DEFAULT_CATEGORIES = [
  { _id: 'hot', name: '热销', emoji: '🔥', sort: 1 },
  { _id: 'rice', name: '盖饭', emoji: '🍚', sort: 2 },
  { _id: 'noodle', name: '面食', emoji: '🍜', sort: 3 },
  { _id: 'dimsum', name: '点心', emoji: '🥟', sort: 4 },
  { _id: 'veggie', name: '蔬菜', emoji: '🥦', sort: 5 },
  { _id: 'soup', name: '汤品', emoji: '🍲', sort: 6 },
  { _id: 'drink', name: '饮品', emoji: '🧋', sort: 7 }
];

// ============ 菜品 — 每家门店共用分类但菜品不同 ============
var DEFAULT_DISHES = [
  // ===== 朝阳大悦城 =====
  { _id: 'd1', name: '招牌红烧肉饭', desc: '精选五花肉慢火红烧，配白米饭', price: 2800, original: 3500, storeId: 'store_chaoyang', categoryId: 'hot', sales: 3200, isOnSale: true, tag: '招牌', tagColor: '#FF5722', image: '', specs: [], skuPrices: {} },
  { _id: 'd2', name: '香辣牛肉面', desc: '手擀面条，现煮麻辣牛骨浓汤', price: 2600, storeId: 'store_chaoyang', categoryId: 'hot', sales: 2800, isOnSale: true, tag: '辣', tagColor: '#E53935', spicy: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd3', name: '蒸饺拼盘 (12只)', desc: '猪肉白菜/韭菜鸡蛋，皮薄馅足', price: 2200, storeId: 'store_chaoyang', categoryId: 'hot', sales: 1900, isOnSale: true, tag: '热销', tagColor: '#FFA000', image: '', specs: [], skuPrices: {} },
  { _id: 'd4', name: '蒜蓉炒时蔬', desc: '新鲜时令蔬菜，大火翻炒', price: 1400, storeId: 'store_chaoyang', categoryId: 'hot', sales: 1400, isOnSale: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd5', name: '黑椒牛柳饭', desc: '嫩滑牛柳配黑椒汁，浇白米饭', price: 3200, original: 3800, storeId: 'store_chaoyang', categoryId: 'rice', sales: 980, isOnSale: true, tag: '新品', tagColor: '#4CAF50', image: '', specs: [], skuPrices: {} },
  { _id: 'd6', name: '梅菜扣肉饭', desc: '惠州传统风味，入味软糯', price: 2800, storeId: 'store_chaoyang', categoryId: 'rice', sales: 1100, isOnSale: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd7', name: '番茄炒蛋饭', desc: '经典家常菜，酸甜开胃', price: 1800, storeId: 'store_chaoyang', categoryId: 'rice', sales: 2100, isOnSale: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd8', name: '担担面', desc: '花生芝麻酱底，麻辣鲜香', price: 2200, storeId: 'store_chaoyang', categoryId: 'noodle', sales: 1600, isOnSale: true, tag: '辣', tagColor: '#E53935', spicy: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd9', name: '阳春面', desc: '清汤挂面，葱花猪油，江南风味', price: 1400, storeId: 'store_chaoyang', categoryId: 'noodle', sales: 860, isOnSale: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd11', name: '小笼包 (8只)', desc: '皮薄汁多，现蒸现卖', price: 1800, storeId: 'store_chaoyang', categoryId: 'dimsum', sales: 2400, isOnSale: true, tag: '招牌', tagColor: '#FF5722', image: '', specs: [], skuPrices: {} },
  { _id: 'd12', name: '煎饺 (10只)', desc: '底脆皮薄，猪肉韭菜馅', price: 1600, storeId: 'store_chaoyang', categoryId: 'dimsum', sales: 1700, isOnSale: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd17', name: '鲜榨橙汁', desc: '现榨不加糖，满满维C', price: 1200, storeId: 'store_chaoyang', categoryId: 'drink', sales: 900, isOnSale: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd18', name: '热柠蜂蜜茶', desc: '温热舒心，清咽润嗓', price: 1000, storeId: 'store_chaoyang', categoryId: 'drink', sales: 730, isOnSale: true, image: '', specs: [], skuPrices: {} },

  // ===== 中关村 =====
  { _id: 'd21', name: '红烧牛腩面', desc: '大块牛腩慢炖4小时，浓郁入味', price: 3000, storeId: 'store_haidian', categoryId: 'noodle', sales: 1800, isOnSale: true, tag: '招牌', tagColor: '#FF5722', image: '', specs: [], skuPrices: {} },
  { _id: 'd22', name: '宫保鸡丁饭', desc: '传统川味，花生粒粒香', price: 2400, storeId: 'store_haidian', categoryId: 'rice', sales: 1500, isOnSale: true, tag: '辣', tagColor: '#E53935', spicy: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd23', name: '酸辣粉', desc: '酸辣开胃，Q弹爽滑', price: 1600, storeId: 'store_haidian', categoryId: 'noodle', sales: 2600, isOnSale: true, tag: '辣', tagColor: '#E53935', spicy: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd24', name: '虾仁蒸饺 (8只)', desc: '鲜虾猪肉馅，晶莹剔透', price: 2200, original: 2800, storeId: 'store_haidian', categoryId: 'dimsum', sales: 1200, isOnSale: true, tag: '新品', tagColor: '#4CAF50', image: '', specs: [], skuPrices: {} },
  { _id: 'd25', name: '糖醋里脊饭', desc: '外酥里嫩，酸甜可口', price: 2600, storeId: 'store_haidian', categoryId: 'rice', sales: 1900, isOnSale: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd26', name: '番茄蛋花汤', desc: '酸甜开胃，营养均衡', price: 1000, storeId: 'store_haidian', categoryId: 'soup', sales: 800, isOnSale: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd27', name: '冰柠檬绿茶', desc: '清新冰凉，消暑佳品', price: 900, original: 1200, storeId: 'store_haidian', categoryId: 'drink', sales: 2100, isOnSale: true, tag: '特价', tagColor: '#E53935', image: '', specs: [], skuPrices: {} },

  // ===== 金融街 =====
  { _id: 'd31', name: '澳洲和牛饭', desc: 'M5和牛肉片，温泉蛋加持', price: 6800, storeId: 'store_xicheng', categoryId: 'rice', sales: 620, isOnSale: true, tag: '奢华', tagColor: '#9C27B0', image: '', specs: [], skuPrices: {} },
  { _id: 'd32', name: '鲍汁捞面', desc: '鲜鲍汁底，配龙虾丸', price: 4800, storeId: 'store_xicheng', categoryId: 'noodle', sales: 450, isOnSale: true, tag: '招牌', tagColor: '#FF5722', image: '', specs: [], skuPrices: {} },
  { _id: 'd33', name: '松露小笼包 (6只)', desc: '黑松露酱入馅，奢享体验', price: 3800, original: 4500, storeId: 'store_xicheng', categoryId: 'dimsum', sales: 380, isOnSale: true, tag: '限量', tagColor: '#FFA000', image: '', specs: [], skuPrices: {} },
  { _id: 'd34', name: '凯撒沙拉', desc: '罗马生菜，帕玛森芝士，碳烤鸡胸', price: 3200, storeId: 'store_xicheng', categoryId: 'veggie', sales: 520, isOnSale: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd35', name: '花胶炖鸡汤', desc: '足料花胶，老鸡慢炖8小时', price: 5800, storeId: 'store_xicheng', categoryId: 'soup', sales: 290, isOnSale: true, tag: '滋补', tagColor: '#4CAF50', image: '', specs: [], skuPrices: {} },
  { _id: 'd36', name: '大红袍奶茶', desc: '武夷山大红袍茶底，醇厚回甘', price: 2200, storeId: 'store_xicheng', categoryId: 'drink', sales: 880, isOnSale: true, tag: '人气', tagColor: '#FFA000', image: '', specs: [], skuPrices: {} },

  // ===== 簋街 =====
  { _id: 'd41', name: '麻辣小龙虾饭', desc: '簋街招牌，麻辣鲜香，配啤酒绝配', price: 3200, storeId: 'store_dongcheng', categoryId: 'hot', sales: 4200, isOnSale: true, tag: '爆款', tagColor: '#E53935', spicy: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd42', name: '烤串拼盘 (20串)', desc: '羊肉串+牛肉串+鸡翅，夜宵标配', price: 3800, original: 4800, storeId: 'store_dongcheng', categoryId: 'hot', sales: 3500, isOnSale: true, tag: '宵夜', tagColor: '#FFA000', spicy: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd43', name: '酸汤肥牛面', desc: '贵州红酸汤，肥牛满满', price: 2600, storeId: 'store_dongcheng', categoryId: 'noodle', sales: 2100, isOnSale: true, tag: '辣', tagColor: '#E53935', spicy: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd44', name: '炸酱面', desc: '北京传统炸酱，配时令小菜', price: 2000, storeId: 'store_dongcheng', categoryId: 'noodle', sales: 1600, isOnSale: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd45', name: '猪骨萝卜汤', desc: '大骨慢炖4小时，奶白浓郁', price: 1600, storeId: 'store_dongcheng', categoryId: 'soup', sales: 980, isOnSale: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd46', name: '干煸四季豆', desc: '干辣椒爆炒，外焦里嫩', price: 1600, storeId: 'store_dongcheng', categoryId: 'veggie', sales: 740, isOnSale: true, tag: '辣', tagColor: '#E53935', spicy: true, image: '', specs: [], skuPrices: {} },
  { _id: 'd47', name: '精酿啤酒', desc: '本地精酿，麦香浓郁', price: 1800, storeId: 'store_dongcheng', categoryId: 'drink', sales: 3100, isOnSale: true, tag: '人气', tagColor: '#FFA000', image: '', specs: [], skuPrices: {} },
  { _id: 'd48', name: '红糖冰粉', desc: '手工冰粉，红糖+花生碎+葡萄干', price: 800, storeId: 'store_dongcheng', categoryId: 'drink', sales: 2800, isOnSale: true, image: '', specs: [], skuPrices: {} },
];

// ============ API ============

function initData() {
  var needReset = false;

  if (!wx.getStorageSync(STORAGE_KEYS.CATEGORIES)) {
    wx.setStorageSync(STORAGE_KEYS.CATEGORIES, DEFAULT_CATEGORIES);
    needReset = true;
  }
  if (!wx.getStorageSync(STORAGE_KEYS.DISHES)) {
    wx.setStorageSync(STORAGE_KEYS.DISHES, DEFAULT_DISHES);
    needReset = true;
  }

  // 检测旧数据：如果已缓存的菜品没有 storeId 字段，强制刷新
  var cachedDishes = wx.getStorageSync(STORAGE_KEYS.DISHES);
  if (cachedDishes && cachedDishes.length > 0) {
    var firstDish = cachedDishes[0];
    if (firstDish.storeId === undefined) {
      // 旧格式数据，覆盖为新数据
      wx.setStorageSync(STORAGE_KEYS.DISHES, DEFAULT_DISHES);
      wx.setStorageSync(STORAGE_KEYS.CATEGORIES, DEFAULT_CATEGORIES);
    }
  }
}

// 门店
function getStores() { return DEFAULT_STORES; }
function getStoreById(id) { return DEFAULT_STORES.find(function(s) { return s._id === id; }); }

// 分类
function getCategories() { initData(); return wx.getStorageSync(STORAGE_KEYS.CATEGORIES) || DEFAULT_CATEGORIES; }

// 菜品 — 按门店+分类过滤
function getDishes(storeId, categoryId) {
  initData();
  var dishes = wx.getStorageSync(STORAGE_KEYS.DISHES) || DEFAULT_DISHES;
  var onSale = dishes.filter(function(d) { return d.isOnSale && d.storeId === storeId; });
  if (categoryId) onSale = onSale.filter(function(d) { return d.categoryId === categoryId; });
  return onSale;
}
function getDishById(id) {
  var dishes = wx.getStorageSync(STORAGE_KEYS.DISHES) || DEFAULT_DISHES;
  return dishes.find(function(d) { return d._id === id; });
}

// 订单
function getOrders(storeId, status) {
  var orders = wx.getStorageSync(STORAGE_KEYS.ORDERS) || [];
  if (storeId) orders = orders.filter(function(o) { return o.storeId === storeId; });
  var sorted = orders.slice().sort(function(a, b) { return new Date(b.createTime) - new Date(a.createTime); });
  if (!status || status === 'all') return sorted;
  if (status === 'active') return sorted.filter(function(o) { return ['pending', 'paid', 'accepted'].indexOf(o.status) >= 0; });
  if (status === 'completed') return sorted.filter(function(o) { return ['completed', 'cancelled'].indexOf(o.status) >= 0; });
  return sorted.filter(function(o) { return o.status === status; });
}
function getOrderById(id) {
  var orders = wx.getStorageSync(STORAGE_KEYS.ORDERS) || [];
  return orders.find(function(o) { return o._id === id; });
}

function createOrder(data) {
  var orders = wx.getStorageSync(STORAGE_KEYS.ORDERS) || [];
  var order = {
    _id: 'ORDER' + Date.now().toString().slice(-6),
    items: data.items,
    totalPrice: data.totalPrice,
    mode: data.mode || 'takeout',
    address: data.address || null,
    remark: data.remark || '',
    storeId: data.storeId,
    storeName: data.storeName,
    status: 'accepted',
    createTime: new Date().toISOString()
  };
  orders.unshift(order);
  wx.setStorageSync(STORAGE_KEYS.ORDERS, orders);
  return order;
}

function updateOrderStatus(orderId, newStatus) {
  var orders = wx.getStorageSync(STORAGE_KEYS.ORDERS) || [];
  var order = orders.find(function(o) { return o._id === orderId; });
  if (order) {
    var allowed = { 'pending': ['paid', 'cancelled'], 'paid': ['accepted', 'cancelled'], 'accepted': ['completed'] };
    if (allowed[order.status] && allowed[order.status].indexOf(newStatus) >= 0) {
      order.status = newStatus;
      wx.setStorageSync(STORAGE_KEYS.ORDERS, orders);
      return order;
    }
  }
  return null;
}

// ============ 桌位 ============

// 默认桌位数据（按门店）
var DEFAULT_TABLES = {
  'store_chaoyang': [
    { _id: 't1', storeId: 'store_chaoyang', name: 'A01', type: '大厅散台', capacity: 4, status: 'free' },
    { _id: 't2', storeId: 'store_chaoyang', name: 'A02', type: '大厅散台', capacity: 4, status: 'free' },
    { _id: 't3', storeId: 'store_chaoyang', name: 'A03', type: '大厅散台', capacity: 2, status: 'free' },
    { _id: 't4', storeId: 'store_chaoyang', name: 'B01', type: '靠窗卡座', capacity: 4, status: 'free' },
    { _id: 't5', storeId: 'store_chaoyang', name: 'B02', type: '靠窗卡座', capacity: 6, status: 'occupied' },
    { _id: 't6', storeId: 'store_chaoyang', name: 'V01', type: '包厢', capacity: 8, minSpend: 500, status: 'free' },
    { _id: 't7', storeId: 'store_chaoyang', name: 'V02', type: '包厢', capacity: 10, minSpend: 800, status: 'reserved' },
    { _id: 't8', storeId: 'store_chaoyang', name: 'V03', type: '包厢', capacity: 6, minSpend: 400, status: 'free' },
  ],
  'store_haidian': [
    { _id: 't11', storeId: 'store_haidian', name: 'T01', type: '大厅散台', capacity: 4, status: 'free' },
    { _id: 't12', storeId: 'store_haidian', name: 'T02', type: '大厅散台', capacity: 2, status: 'occupied' },
    { _id: 't13', storeId: 'store_haidian', name: 'T03', type: '大厅散台', capacity: 6, status: 'free' },
    { _id: 't14', storeId: 'store_haidian', name: 'K01', type: '卡座', capacity: 4, status: 'free' },
    { _id: 't15', storeId: 'store_haidian', name: 'P01', type: '包厢', capacity: 8, minSpend: 400, status: 'free' },
  ],
  'store_xicheng': [
    { _id: 't21', storeId: 'store_xicheng', name: 'F01', type: '大厅散台', capacity: 2, status: 'free' },
    { _id: 't22', storeId: 'store_xicheng', name: 'F02', type: '大厅散台', capacity: 4, status: 'free' },
    { _id: 't23', storeId: 'store_xicheng', name: 'F03', type: '大厅散台', capacity: 4, status: 'reserved' },
    { _id: 't24', storeId: 'store_xicheng', name: 'C01', type: '靠窗卡座', capacity: 4, status: 'free' },
    { _id: 't25', storeId: 'store_xicheng', name: 'V01', type: '商务包厢', capacity: 8, minSpend: 1000, status: 'free' },
    { _id: 't26', storeId: 'store_xicheng', name: 'V02', type: '商务包厢', capacity: 12, minSpend: 1500, status: 'free' },
    { _id: 't27', storeId: 'store_xicheng', name: 'V03', type: '私密包厢', capacity: 6, minSpend: 600, status: 'free' },
  ],
  'store_dongcheng': [
    { _id: 't31', storeId: 'store_dongcheng', name: 'G01', type: '大厅散台', capacity: 4, status: 'free' },
    { _id: 't32', storeId: 'store_dongcheng', name: 'G02', type: '大厅散台', capacity: 4, status: 'free' },
    { _id: 't33', storeId: 'store_dongcheng', name: 'G03', type: '大厅散台', capacity: 6, status: 'free' },
    { _id: 't34', storeId: 'store_dongcheng', name: 'G04', type: '大厅散台', capacity: 2, status: 'occupied' },
    { _id: 't35', storeId: 'store_dongcheng', name: 'Y01', type: '露天阳台位', capacity: 4, status: 'free' },
    { _id: 't36', storeId: 'store_dongcheng', name: 'Y02', type: '露天阳台位', capacity: 6, status: 'free' },
    { _id: 't37', storeId: 'store_dongcheng', name: 'P01', type: '包厢', capacity: 10, minSpend: 500, status: 'free' },
  ],
};

function getTables(storeId) {
  return DEFAULT_TABLES[storeId] || [];
}

// ============ 预订 ============

function createReservation(data) {
  var reservations = wx.getStorageSync('reservations') || [];
  var r = {
    _id: 'RES' + Date.now().toString().slice(-6),
    storeId: data.storeId,
    storeName: data.storeName,
    tableId: data.tableId,
    tableName: data.tableName,
    name: data.name,
    phone: data.phone,
    date: data.date,
    time: data.time,
    guests: data.guests,
    remark: data.remark || '',
    status: 'confirmed',
    createTime: new Date().toISOString()
  };
  reservations.unshift(r);
  wx.setStorageSync('reservations', reservations);

  // 更新桌位状态
  var storeId = data.storeId;
  var tables = DEFAULT_TABLES[storeId];
  if (tables) {
    var table = tables.find(function(t) { return t._id === data.tableId; });
    if (table) table.status = 'reserved';
  }
  return r;
}

function getReservations(storeId) {
  var reservations = wx.getStorageSync('reservations') || [];
  if (storeId) reservations = reservations.filter(function(r) { return r.storeId === storeId; });
  return reservations.sort(function(a, b) { return new Date(b.createTime) - new Date(a.createTime); });
}

function resetMockData() {
  wx.setStorageSync(STORAGE_KEYS.CATEGORIES, DEFAULT_CATEGORIES);
  wx.setStorageSync(STORAGE_KEYS.DISHES, DEFAULT_DISHES);
  wx.setStorageSync(STORAGE_KEYS.ORDERS, []);
  wx.setStorageSync('reservations', []);
  // 重置桌位状态
  for (var key in DEFAULT_TABLES) {
    DEFAULT_TABLES[key].forEach(function(t) {
      var prefix = t._id.charAt(0);
      // 只重置非occupied的
    });
  }
}

module.exports = {
  getStores: getStores,
  getStoreById: getStoreById,
  getCategories: getCategories,
  getDishes: getDishes,
  getDishById: getDishById,
  getOrders: getOrders,
  getOrderById: getOrderById,
  createOrder: createOrder,
  updateOrderStatus: updateOrderStatus,
  getTables: getTables,
  createReservation: createReservation,
  getReservations: getReservations,
  resetMockData: resetMockData
};
