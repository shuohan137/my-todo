// Mock 数据服务（后续替换为微信云开发 API 调用）

import type { Dish, Category, Order } from '../types';

// ---- Mock 数据 ----
const mockCategories: Category[] = [
  { _id: 'cat1', name: '热销推荐', sort: 1 },
  { _id: 'cat2', name: '主食', sort: 2 },
  { _id: 'cat3', name: '小吃', sort: 3 },
  { _id: 'cat4', name: '饮品', sort: 4 },
  { _id: 'cat5', name: '甜品', sort: 5 },
];

let mockDishes: Dish[] = [
  {
    _id: 'd1', name: '红烧排骨饭', image: '', price: 2800, categoryId: 'cat2',
    sales: 328, isOnSale: true, specs: [], skuPrices: {},
  },
  {
    _id: 'd2', name: '麻辣香锅', image: '', price: 3800, categoryId: 'cat1',
    sales: 556, isOnSale: true,
    specs: [{ name: '辣度', options: ['微辣', '中辣', '特辣'] }],
    skuPrices: { '微辣': 3800, '中辣': 3800, '特辣': 4000 },
  },
  {
    _id: 'd3', name: '番茄鸡蛋面', image: '', price: 1800, categoryId: 'cat2',
    sales: 289, isOnSale: true, specs: [], skuPrices: {},
  },
  {
    _id: 'd4', name: '炸鸡翅', image: '', price: 1500, categoryId: 'cat3',
    sales: 432, isOnSale: true,
    specs: [{ name: '份量', options: ['小份', '大份'] }],
    skuPrices: { '小份': 1500, '大份': 2200 },
  },
  {
    _id: 'd5', name: '薯条', image: '', price: 1200, categoryId: 'cat3',
    sales: 298, isOnSale: false, specs: [], skuPrices: {},
  },
  {
    _id: 'd6', name: '冰柠茶', image: '', price: 1000, categoryId: 'cat4',
    sales: 621, isOnSale: true,
    specs: [{ name: '规格', options: ['中杯', '大杯'] }],
    skuPrices: { '中杯': 1000, '大杯': 1400 },
  },
  {
    _id: 'd7', name: '珍珠奶茶', image: '', price: 1200, categoryId: 'cat4',
    sales: 489, isOnSale: true,
    specs: [
      { name: '温度', options: ['常温', '加冰'] },
      { name: '规格', options: ['中杯', '大杯'] },
    ],
    skuPrices: {
      '常温_中杯': 1200, '常温_大杯': 1600,
      '加冰_中杯': 1200, '加冰_大杯': 1600,
    },
  },
  {
    _id: 'd8', name: '提拉米苏', image: '', price: 2200, categoryId: 'cat5',
    sales: 156, isOnSale: true, specs: [], skuPrices: {},
  },
];

let mockOrders: Order[] = [
  {
    _id: 'o1', userId: 'u1',
    items: [
      { dishId: 'd1', name: '红烧排骨饭', specKey: '', specText: '', price: 2800, quantity: 1 },
      { dishId: 'd6', name: '冰柠茶', specKey: '大杯', specText: '大杯', price: 1400, quantity: 2 },
    ],
    totalPrice: 5600, mode: 'dine_in', tableNo: 'A05', remark: '',
    status: 'paid', createTime: new Date(Date.now() - 300000).toISOString(),
  },
  {
    _id: 'o2', userId: 'u2',
    items: [
      { dishId: 'd2', name: '麻辣香锅', specKey: '中辣', specText: '中辣', price: 3800, quantity: 1 },
      { dishId: 'd7', name: '珍珠奶茶', specKey: '加冰_中杯', specText: '加冰/中杯', price: 1200, quantity: 1 },
    ],
    totalPrice: 5000, mode: 'takeout', address: { name: '张三', phone: '13800138000', detail: 'xx小区3栋501' },
    remark: '不要香菜', status: 'paid', createTime: new Date(Date.now() - 600000).toISOString(),
  },
  {
    _id: 'o3', userId: 'u3',
    items: [
      { dishId: 'd10', name: '酸辣粉', specKey: '特辣', specText: '特辣', price: 1800, quantity: 1 },
      { dishId: 'd4', name: '炸鸡翅', specKey: '大份', specText: '大份', price: 2200, quantity: 1 },
    ],
    totalPrice: 4000, mode: 'dine_in', tableNo: 'B12', remark: '',
    status: 'accepted', createTime: new Date(Date.now() - 1800000).toISOString(),
  },
  {
    _id: 'o4', userId: 'u4',
    items: [
      { dishId: 'd8', name: '提拉米苏', specKey: '', specText: '', price: 2200, quantity: 2 },
    ],
    totalPrice: 4400, mode: 'dine_in', tableNo: 'C03', remark: '少糖',
    status: 'completed', createTime: new Date(Date.now() - 7200000).toISOString(),
  },
];

// ---- API 方法 ----

// 菜品
export async function fetchDishes(): Promise<Dish[]> {
  return [...mockDishes];
}

export async function fetchDish(id: string): Promise<Dish | undefined> {
  return mockDishes.find(d => d._id === id);
}

export async function createDish(data: Omit<Dish, '_id' | 'sales'>): Promise<Dish> {
  const newDish: Dish = {
    ...data,
    _id: 'd' + Date.now(),
    sales: 0,
  };
  mockDishes.unshift(newDish);
  return newDish;
}

export async function updateDish(id: string, data: Partial<Dish>): Promise<Dish | undefined> {
  const idx = mockDishes.findIndex(d => d._id === id);
  if (idx >= 0) {
    mockDishes[idx] = { ...mockDishes[idx], ...data };
    return mockDishes[idx];
  }
  return undefined;
}

export async function deleteDish(id: string): Promise<boolean> {
  mockDishes = mockDishes.filter(d => d._id !== id);
  return true;
}

export async function toggleDishOnSale(id: string): Promise<Dish | undefined> {
  const dish = mockDishes.find(d => d._id === id);
  if (dish) {
    dish.isOnSale = !dish.isOnSale;
  }
  return dish;
}

// 分类
export async function fetchCategories(): Promise<Category[]> {
  return [...mockCategories];
}

// 订单
export async function fetchOrders(status?: string): Promise<Order[]> {
  if (!status || status === 'all') return [...mockOrders].sort((a, b) => b.createTime.localeCompare(a.createTime));
  if (status === 'active') return mockOrders.filter(o => ['paid', 'accepted', 'ready', 'delivering'].includes(o.status));
  if (status === 'new') return mockOrders.filter(o => o.status === 'paid');
  return mockOrders.filter(o => o.status === status);
}

export async function updateOrderStatus(orderId: string, newStatus: string): Promise<Order | undefined> {
  const order = mockOrders.find(o => o._id === orderId);
  if (order) {
    order.status = newStatus as Order['status'];
  }
  return order;
}

// 数据统计
export async function fetchDashboardStats() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todayOrders = mockOrders.filter(o => new Date(o.createTime) >= today && o.status !== 'cancelled');
  const todayRevenue = todayOrders.reduce((sum, o) => sum + o.totalPrice, 0);
  const paidOrders = mockOrders.filter(o => o.status === 'paid').length;

  return {
    todayRevenue,
    todayOrderCount: todayOrders.length,
    newOrders: paidOrders,
    totalDishes: mockDishes.length,
    onSaleDishes: mockDishes.filter(d => d.isOnSale).length,
  };
}
