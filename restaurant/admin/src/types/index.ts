// 菜品分类
export interface Category {
  _id: string;
  name: string;
  sort: number;
}

// SKU规格维度
export interface Spec {
  name: string;
  options: string[];
}

// SKU价格映射
export interface SkuPrices {
  [key: string]: number;
}

// 菜品
export interface Dish {
  _id: string;
  name: string;
  image: string;
  price: number;       // 基础价格（分）
  categoryId: string;
  sales: number;
  isOnSale: boolean;
  specs: Spec[];
  skuPrices: SkuPrices;
}

// 新菜品表单
export interface DishFormData {
  name: string;
  image: string;
  price: number;
  categoryId: string;
  isOnSale: boolean;
  specs: Spec[];
  skuPrices: SkuPrices;
}

// 订单项
export interface OrderItem {
  dishId: string;
  name: string;
  specKey: string;
  specText: string;
  price: number;
  quantity: number;
}

// 订单状态
export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'accepted'
  | 'ready'
  | 'delivering'
  | 'completed'
  | 'cancelled';

// 订单
export interface Order {
  _id: string;
  userId: string;
  items: OrderItem[];
  totalPrice: number;
  mode: 'dine_in' | 'takeout';
  tableNo?: string;
  address?: {
    name: string;
    phone: string;
    detail: string;
  };
  remark: string;
  status: OrderStatus;
  createTime: string;
}
