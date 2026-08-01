import { useState, useEffect, useCallback } from 'react';
import { fetchOrders, updateOrderStatus } from '../../services/api';
import type { Order, OrderStatus } from '../../types';

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: '待支付',
  paid: '待接单',
  accepted: '制作中',
  ready: '待取餐',
  delivering: '配送中',
  completed: '已完成',
  cancelled: '已取消',
};

const TAG_CLASS: Record<OrderStatus, string> = {
  pending: 'tag-new',
  paid: 'tag-new',
  accepted: 'tag-accepted',
  ready: 'tag-ready',
  delivering: 'tag-delivering',
  completed: 'tag-completed',
  cancelled: 'tag-cancelled',
};

const FILTER_TABS = [
  { key: 'all', label: '全部' },
  { key: 'new', label: '新订单' },
  { key: 'active', label: '进行中' },
  { key: 'completed', label: '已完成' },
];

export default function OrderManage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState('new');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const loadOrders = useCallback(() => {
    fetchOrders(filter).then(setOrders);
  }, [filter]);

  useEffect(() => { loadOrders(); }, [loadOrders]);

  // 定时刷新（每30秒）
  useEffect(() => {
    const timer = setInterval(loadOrders, 30000);
    return () => clearInterval(timer);
  }, [loadOrders]);

  // 操作订单状态
  const handleAction = async (orderId: string, newStatus: OrderStatus) => {
    const labels: Record<string, string> = {
      accepted: '确认接单',
      cancelled: '拒绝订单',
      ready: '标记完成制作',
      completed: '确认完成',
    };
    const label = labels[newStatus] || newStatus;

    if (!window.confirm(`确定要${label}吗？`)) return;

    await updateOrderStatus(orderId, newStatus);
    loadOrders();
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const formatTime = (iso: string) => {
    const d = new Date(iso);
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  // 判断是否新订单（5分钟内）
  const isNewOrder = (order: Order) => {
    const diff = Date.now() - new Date(order.createTime).getTime();
    return diff < 5 * 60 * 1000;
  };

  return (
    <div>
      {/* 过滤Tab */}
      <div className="card" style={{ padding: '12px 16px' }}>
        <div className="flex gap-8">
          {FILTER_TABS.map(tab => (
            <button
              key={tab.key}
              className={`btn btn-sm ${filter === tab.key ? 'btn-primary' : 'btn-default'}`}
              onClick={() => setFilter(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 订单列表 */}
      {orders.length === 0 ? (
        <div className="empty-state">暂无订单</div>
      ) : (
        orders.map(order => (
          <div
            key={order._id}
            className="card"
            style={{ borderLeft: isNewOrder(order) && order.status === 'paid'
              ? '4px solid #ff4d4f' : '4px solid transparent' }}
          >
            {/* 订单头 */}
            <div
              className="flex-between"
              style={{ cursor: 'pointer' }}
              onClick={() => toggleExpand(order._id)}
            >
              <div className="flex gap-12" style={{ alignItems: 'center' }}>
                <span style={{ fontWeight: 600, fontSize: 16 }}>
                  #{order._id.slice(-6)}
                </span>
                <span style={{ fontSize: 13, color: '#999' }}>
                  {order.mode === 'dine_in' ? '🍽️ 堂食' : '🛵 外卖'}
                  {order.tableNo && ` · ${order.tableNo}桌`}
                </span>
                <span className={`status-tag ${TAG_CLASS[order.status]}`}>
                  {STATUS_LABELS[order.status]}
                </span>
                {isNewOrder(order) && order.status === 'paid' && (
                  <span className="status-tag tag-new">NEW</span>
                )}
              </div>
              <div className="flex gap-8" style={{ alignItems: 'center' }}>
                <span className="text-price" style={{ fontWeight: 600, fontSize: 16 }}>
                  ¥{(order.totalPrice / 100).toFixed(2)}
                </span>
                <span style={{ color: '#ccc', fontSize: 18 }}>
                  {expandedId === order._id ? '▾' : '▸'}
                </span>
              </div>
            </div>

            <div style={{ fontSize: 13, color: '#999', marginTop: 4 }}>
              {formatTime(order.createTime)}
              {order.address && ` · ${order.address.name} ${order.address.phone}`}
            </div>

            {/* 展开详情 */}
            {expandedId === order._id && (
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid #f0f0f0' }}>
                {/* 菜品明细 */}
                <table>
                  <thead>
                    <tr>
                      <th>菜品</th>
                      <th>规格</th>
                      <th>单价</th>
                      <th>数量</th>
                      <th>小计</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items.map((item, i) => (
                      <tr key={i}>
                        <td>{item.name}</td>
                        <td className="text-gray">{item.specText || '-'}</td>
                        <td>¥{(item.price / 100).toFixed(2)}</td>
                        <td>x{item.quantity}</td>
                        <td className="text-price">
                          ¥{((item.price * item.quantity) / 100).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* 备注 */}
                {order.remark && (
                  <div className="mt-16 text-gray">
                    📝 备注：{order.remark}
                  </div>
                )}

                {/* 外卖地址 */}
                {order.address && (
                  <div className="mt-8 text-gray">
                    📍 地址：{order.address.detail} ({order.address.name} {order.address.phone})
                  </div>
                )}

                {/* 操作按钮 */}
                <div className="mt-16 flex gap-8" style={{ justifyContent: 'flex-end' }}>
                  {order.status === 'paid' && (
                    <>
                      <button
                        className="btn btn-success"
                        onClick={() => handleAction(order._id, 'accepted')}
                      >
                        接单
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleAction(order._id, 'cancelled')}
                      >
                        拒单
                      </button>
                    </>
                  )}
                  {order.status === 'accepted' && (
                    <button
                      className="btn btn-primary"
                      onClick={() => handleAction(order._id, 'ready')}
                    >
                      完成制作
                    </button>
                  )}
                  {(order.status === 'ready' || order.status === 'delivering') && (
                    <button
                      className="btn btn-success"
                      onClick={() => handleAction(order._id, 'completed')}
                    >
                      确认完成
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
