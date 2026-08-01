// SKU规格选择弹窗组件
// 处理多维度规格组合（如：辣度+份量），计算对应价格

Component({
  properties: {
    dish: {
      type: Object,
      value: null,
    },
    // 编辑模式：传入已有选择可回填
    editItem: {
      type: Object,
      value: null,
    },
  },

  data: {
    // 当前各维度选中的选项索引
    selectedIndexes: [],
    // 当前各维度选中的选项文本
    selectedOptions: [],
    // 计算后的价格
    currentPrice: 0,
    // 组合key
    specKey: '',
    // 规格描述文本
    specText: '',
    // 数量
    quantity: 1,
    // 是否可以确认
    canConfirm: false,
    // 动画控制
    animating: false,
  },

  lifetimes: {
    attached() {
      this.initSpecs();
    },
  },

  methods: {
    // 初始化规格选择
    initSpecs() {
      const { dish, editItem } = this.properties;
      if (!dish || !dish.specs) return;

      // 有编辑项时回填
      if (editItem && editItem.specKey) {
        const keyParts = editItem.specKey.split('_');
        const selectedOptions = [...keyParts];
        const selectedIndexes = dish.specs.map((spec, i) => {
          const idx = spec.options.indexOf(keyParts[i]);
          return idx >= 0 ? idx : -1;
        });
        const canConfirm = selectedIndexes.every(idx => idx >= 0);
        const specText = selectedOptions.join(' / ');
        const price = dish.skuPrices[editItem.specKey] || dish.price;

        this.setData({
          selectedIndexes,
          selectedOptions,
          specKey: editItem.specKey,
          specText,
          currentPrice: price,
          quantity: editItem.quantity || 1,
          canConfirm,
        });
      } else {
        // 默认选中每维度第一个
        const selectedIndexes = dish.specs.map(() => 0);
        const selectedOptions = dish.specs.map((spec, i) => spec.options[0]);
        const specKey = selectedOptions.join('_');
        const specText = selectedOptions.join(' / ');
        const price = dish.skuPrices[specKey] || dish.price;
        const canConfirm = dish.specs.length === selectedIndexes.length;

        this.setData({
          selectedIndexes,
          selectedOptions,
          specKey,
          specText,
          currentPrice: price,
          canConfirm,
        });
      }
    },

    // 点击规格选项
    onSpecOptionTap(e) {
      const { dimIndex, optIndex } = e.currentTarget.dataset;
      const { dish } = this.properties;
      const selectedIndexes = [...this.data.selectedIndexes];
      const selectedOptions = [...this.data.selectedOptions];

      // 更新选择
      selectedIndexes[dimIndex] = optIndex;
      selectedOptions[dimIndex] = dish.specs[dimIndex].options[optIndex];

      // 构建组合key
      const specKey = selectedOptions.join('_');
      const specText = selectedOptions.join(' / ');
      const price = dish.skuPrices[specKey] || dish.price;

      // 检查是否所有维度都已选择
      const canConfirm = selectedIndexes.every(idx => idx >= 0);

      this.setData({
        selectedIndexes,
        selectedOptions,
        specKey,
        specText,
        currentPrice: price,
        canConfirm,
      });
    },

    // 数量减
    onDecrease() {
      if (this.data.quantity > 1) {
        this.setData({ quantity: this.data.quantity - 1 });
      }
    },

    // 数量加
    onIncrease() {
      this.setData({ quantity: this.data.quantity + 1 });
    },

    // 确认选择
    onConfirm() {
      if (!this.data.canConfirm) {
        wx.showToast({ title: '请选择完整规格', icon: 'none' });
        return;
      }

      this.triggerEvent('confirm', {
        dish: this.properties.dish,
        specKey: this.data.specKey,
        specText: this.data.specText,
        price: this.data.currentPrice,
        quantity: this.data.quantity,
      });
    },

    // 关闭弹窗
    onClose() {
      this.triggerEvent('close');
    },

    // 阻止冒泡
    onStopPropagation() {},
  },
});
