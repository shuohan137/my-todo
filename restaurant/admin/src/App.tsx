import { Routes, Route, NavLink, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard/Dashboard';
import DishManage from './pages/DishManage/DishManage';
import OrderManage from './pages/OrderManage/OrderManage';

const MENU = [
  { path: '/', label: '数据看板', icon: '📊' },
  { path: '/dishes', label: '菜品管理', icon: '🍽️' },
  { path: '/orders', label: '订单管理', icon: '📋' },
];

function Sidebar() {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">🍜 美味餐厅后台</div>
      <nav className="sidebar-menu">
        {MENU.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `sidebar-item ${isActive ? 'active' : ''}`
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default function App() {
  const location = useLocation();
  const currentMenu = MENU.find(m => {
    if (m.path === '/') return location.pathname === '/';
    return location.pathname.startsWith(m.path);
  });

  return (
    <div className="layout">
      <Sidebar />
      <div className="main">
        <header className="main-header">
          {currentMenu?.label || '商家后台'}
        </header>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dishes" element={<DishManage />} />
            <Route path="/orders" element={<OrderManage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
