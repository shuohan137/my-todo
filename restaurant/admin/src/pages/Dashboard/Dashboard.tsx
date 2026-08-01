import { useState, useEffect } from 'react';
import { fetchDashboardStats } from '../../services/api';

interface Stats {
  todayRevenue: number;
  todayOrderCount: number;
  newOrders: number;
  totalDishes: number;
  onSaleDishes: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    todayRevenue: 0,
    todayOrderCount: 0,
    newOrders: 0,
    totalDishes: 0,
    onSaleDishes: 0,
  });

  useEffect(() => {
    fetchDashboardStats().then(setStats);
  }, []);

  return (
    <div>
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-label">今日营业额</div>
          <div className="stat-value price">
            ¥{(stats.todayRevenue / 100).toFixed(2)}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">今日订单数</div>
          <div className="stat-value blue">{stats.todayOrderCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">待接单</div>
          <div className="stat-value" style={{ color: stats.newOrders > 0 ? '#ff4d4f' : '#333' }}>
            {stats.newOrders}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">在售菜品</div>
          <div className="stat-value green">
            {stats.onSaleDishes} / {stats.totalDishes}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">快捷入口</div>
        <div className="flex gap-12">
          <a href="/orders" className="btn btn-primary">查看新订单</a>
          <a href="/dishes" className="btn btn-default">管理菜品</a>
        </div>
      </div>
    </div>
  );
}
