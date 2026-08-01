import { useState, useEffect, useCallback } from 'react';
import {
  fetchDishes,
  fetchCategories,
  createDish,
  updateDish,
  deleteDish,
  toggleDishOnSale,
} from '../../services/api';
import type { Dish, Category } from '../../types';
import DishForm from './DishForm';

export default function DishManage() {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingDish, setEditingDish] = useState<Dish | null>(null);
  const [filterCate, setFilterCate] = useState('all');

  const loadData = useCallback(() => {
    fetchDishes().then(setDishes);
    fetchCategories().then(setCategories);
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const filtered = filterCate === 'all'
    ? dishes
    : dishes.filter(d => d.categoryId === filterCate);

  const handleCreate = () => {
    setEditingDish(null);
    setShowForm(true);
  };

  const handleEdit = (dish: Dish) => {
    setEditingDish(dish);
    setShowForm(true);
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`确定要删除"${name}"吗？`)) return;
    await deleteDish(id);
    loadData();
  };

  const handleToggle = async (id: string) => {
    await toggleDishOnSale(id);
    loadData();
  };

  const handleFormSubmit = async (data: any) => {
    if (editingDish) {
      await updateDish(editingDish._id, data);
    } else {
      await createDish(data);
    }
    setShowForm(false);
    setEditingDish(null);
    loadData();
  };

  const getCategoryName = (id: string) =>
    categories.find(c => c._id === id)?.name || '未知';

  return (
    <div>
      {/* 工具栏 */}
      <div className="flex-between mb-16">
        <div className="flex gap-8">
          <select
            className="form-select"
            style={{ width: 160 }}
            value={filterCate}
            onChange={e => setFilterCate(e.target.value)}
          >
            <option value="all">全部分类</option>
            {categories.map(c => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
        </div>
        <button className="btn btn-primary" onClick={handleCreate}>
          + 新增菜品
        </button>
      </div>

      {/* 菜品表格 */}
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th style={{ width: 80 }}>图片</th>
                <th>名称</th>
                <th>分类</th>
                <th>价格</th>
                <th>销量</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center text-gray">
                    暂无菜品数据
                  </td>
                </tr>
              ) : (
                filtered.map(dish => (
                  <tr key={dish._id}>
                    <td>
                      {dish.image ? (
                        <img className="dish-thumb" src={dish.image} alt={dish.name} />
                      ) : (
                        <div className="dish-thumb" style={{
                          display: 'flex', alignItems: 'center',
                          justifyContent: 'center', fontSize: 24,
                        }}>🍽️</div>
                      )}
                    </td>
                    <td className="text-bold">{dish.name}</td>
                    <td>{getCategoryName(dish.categoryId)}</td>
                    <td className="text-price">¥{(dish.price / 100).toFixed(2)}</td>
                    <td>{dish.sales}</td>
                    <td>
                      <span className={`status-tag ${dish.isOnSale ? 'tag-ready' : 'tag-cancelled'}`}>
                        {dish.isOnSale ? '上架' : '下架'}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-default btn-sm" onClick={() => handleEdit(dish)}>
                        编辑
                      </button>
                      <button
                        className="btn btn-default btn-sm"
                        onClick={() => handleToggle(dish._id)}
                      >
                        {dish.isOnSale ? '下架' : '上架'}
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(dish._id, dish.name)}
                      >
                        删除
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 新增/编辑弹窗 */}
      {showForm && (
        <DishForm
          dish={editingDish}
          categories={categories}
          onSubmit={handleFormSubmit}
          onCancel={() => { setShowForm(false); setEditingDish(null); }}
        />
      )}
    </div>
  );
}
