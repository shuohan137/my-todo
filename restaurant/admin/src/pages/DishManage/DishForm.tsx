import { useState } from 'react';
import type { Dish, Category } from '../../types';

interface Spec {
  name: string;
  options: string[];
}

interface Props {
  dish: Dish | null;
  categories: Category[];
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

// 生成所有SKU组合
function generateSkuCombinations(specs: Spec[]): string[] {
  if (specs.length === 0) return [''];
  if (specs.length === 1) return specs[0].options;

  const [first, ...rest] = specs;
  const restCombos = generateSkuCombinations(rest);
  const result: string[] = [];
  for (const opt of first.options) {
    for (const combo of restCombos) {
      result.push(combo ? `${opt}_${combo}` : opt);
    }
  }
  return result;
}

export default function DishForm({ dish, categories, onSubmit, onCancel }: Props) {
  const isEdit = !!dish;

  const [form, setForm] = useState({
    name: dish?.name || '',
    image: dish?.image || '',
    price: dish ? (dish.price / 100).toString() : '',
    categoryId: dish?.categoryId || (categories[0]?._id || ''),
    isOnSale: dish?.isOnSale ?? true,
  });

  const [specs, setSpecs] = useState<Spec[]>(
    dish?.specs?.length ? dish.specs.map(s => ({ ...s, options: [...s.options] })) : [],
  );

  const [skuPrices, setSkuPrices] = useState<Record<string, string>>(() => {
    if (dish?.skuPrices) {
      const prices: Record<string, string> = {};
      for (const [key, val] of Object.entries(dish.skuPrices)) {
        prices[key] = (val / 100).toFixed(2);
      }
      return prices;
    }
    return {};
  });

  // 添加规格维度
  const addSpec = () => {
    setSpecs([...specs, { name: '', options: [] }]);
  };

  // 删除规格维度
  const removeSpec = (idx: number) => {
    const newSpecs = specs.filter((_, i) => i !== idx);
    setSpecs(newSpecs);
    // 重新生成SKU
    const combos = generateSkuCombinations(newSpecs);
    const newPrices: Record<string, string> = {};
    for (const combo of combos) {
      newPrices[combo] = skuPrices[combo] || form.price;
    }
    setSkuPrices(newPrices);
  };

  // 修改规格维度名
  const updateSpecName = (idx: number, name: string) => {
    const newSpecs = [...specs];
    newSpecs[idx] = { ...newSpecs[idx], name };
    setSpecs(newSpecs);
  };

  // 修改规格选项列表（逗号分隔输入）
  const updateSpecOptions = (idx: number, optionsStr: string) => {
    const newSpecs = [...specs];
    newSpecs[idx] = {
      ...newSpecs[idx],
      options: optionsStr.split(',').map(s => s.trim()).filter(Boolean),
    };
    setSpecs(newSpecs);

    // 重新生成SKU价格
    const combos = generateSkuCombinations(newSpecs);
    const newPrices: Record<string, string> = {};
    for (const combo of combos) {
      newPrices[combo] = skuPrices[combo] || form.price;
    }
    setSkuPrices(newPrices);
  };

  // 修改SKU价格
  const updateSkuPrice = (key: string, price: string) => {
    setSkuPrices({ ...skuPrices, [key]: price });
  };

  const skuCombos = generateSkuCombinations(specs);

  const handleSubmit = () => {
    if (!form.name.trim()) { alert('请输入菜品名称'); return; }
    if (!form.price || parseFloat(form.price) <= 0) { alert('请输入有效价格'); return; }

    // 构建 skuPrices
    const finalSkuPrices: Record<string, number> = {};
    if (skuCombos.length > 0 && skuCombos[0] !== '') {
      for (const combo of skuCombos) {
        const price = parseFloat(skuPrices[combo] || form.price);
        if (isNaN(price) || price <= 0) {
          alert(`SKU "${combo}" 价格无效`); return;
        }
        finalSkuPrices[combo] = Math.round(price * 100);
      }
    }

    onSubmit({
      name: form.name.trim(),
      image: form.image.trim(),
      price: Math.round(parseFloat(form.price) * 100),
      categoryId: form.categoryId,
      isOnSale: form.isOnSale,
      specs: specs.filter(s => s.name && s.options.length > 0),
      skuPrices: finalSkuPrices,
    });
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span>{isEdit ? '编辑菜品' : '新增菜品'}</span>
          <button className="modal-close" onClick={onCancel}>✕</button>
        </div>

        <div className="modal-body">
          {/* 基本信息 */}
          <div className="form-group">
            <label className="form-label">菜品名称 *</label>
            <input
              className="form-input"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="如：红烧排骨饭"
            />
          </div>

          <div className="flex gap-16">
            <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label">价格 (元) *</label>
              <input
                className="form-input"
                type="number"
                step="0.01"
                value={form.price}
                onChange={e => setForm({ ...form, price: e.target.value })}
                placeholder="0.00"
              />
            </div>
            <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label">分类</label>
              <select
                className="form-select"
                value={form.categoryId}
                onChange={e => setForm({ ...form, categoryId: e.target.value })}
              >
                {categories.map(c => (
                  <option key={c._id} value={c._id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">图片URL</label>
            <input
              className="form-input"
              value={form.image}
              onChange={e => setForm({ ...form, image: e.target.value })}
              placeholder="https://example.com/image.jpg（可暂时留空）"
            />
          </div>

          <div className="form-group">
            <label className="flex" style={{ alignItems: 'center', gap: 8 }}>
              <input
                type="checkbox"
                checked={form.isOnSale}
                onChange={e => setForm({ ...form, isOnSale: e.target.checked })}
              />
              上架销售
            </label>
          </div>

          <div className="divider" style={{ margin: '20px 0', borderTop: '1px solid #f0f0f0' }} />

          {/* 规格配置 */}
          <div className="flex-between mb-16">
            <h4 style={{ fontSize: 15, fontWeight: 600 }}>规格配置（SKU）</h4>
            <button className="btn btn-default btn-sm" onClick={addSpec}>+ 添加规格维度</button>
          </div>

          {specs.map((spec, idx) => (
            <div key={idx} className="sku-group">
              <div className="flex-between mb-16">
                <input
                  className="form-input"
                  style={{ width: 160 }}
                  value={spec.name}
                  onChange={e => updateSpecName(idx, e.target.value)}
                  placeholder="规格名（如：辣度）"
                />
                <button className="btn btn-danger btn-sm" onClick={() => removeSpec(idx)}>
                  删除
                </button>
              </div>
              <input
                className="form-input"
                value={spec.options.join(', ')}
                onChange={e => updateSpecOptions(idx, e.target.value)}
                placeholder="选项，用逗号分隔（如：微辣, 中辣, 特辣）"
              />
            </div>
          ))}

          {/* SKU价格矩阵 */}
          {skuCombos.length > 0 && skuCombos[0] !== '' && (
            <div className="mt-16">
              <h4 className="mb-16" style={{ fontSize: 15, fontWeight: 600 }}>SKU价格矩阵</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12 }}>
                {skuCombos.map(combo => (
                  <div key={combo} className="flex" style={{ alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 13, minWidth: 100, color: '#666' }}>{combo}</span>
                    <input
                      className="form-input"
                      type="number"
                      step="0.01"
                      style={{ width: 80 }}
                      value={skuPrices[combo] || form.price}
                      onChange={e => updateSkuPrice(combo, e.target.value)}
                      placeholder="价格"
                    />
                    <span style={{ fontSize: 13, color: '#999' }}>元</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn btn-default" onClick={onCancel}>取消</button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            {isEdit ? '保存修改' : '确认新增'}
          </button>
        </div>
      </div>
    </div>
  );
}
