// SKU规格选择弹窗 — 处理多维度规格组合
Component({
  properties: {
    dish: { type: Object, value: null },
    editItem: { type: Object, value: null },
  },

  data: {
    selectedIndexes: [],
    selectedOptions: [],
    currentPrice: 0,
    specKey: '',
    specText: '',
    quantity: 1,
    canConfirm: false,
  },

  lifetimes: {
    attached() { this.initSpecs(); },
  },

  methods: {
    initSpecs() {
      const { dish, editItem } = this.properties;
      if (!dish || !dish.specs) return;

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
        this.setData({ selectedIndexes, selectedOptions, specKey: editItem.specKey, specText, currentPrice: price, quantity: editItem.quantity || 1, canConfirm });
      } else {
        const selectedIndexes = dish.specs.map(() => 0);
        const selectedOptions = dish.specs.map((spec, i) => spec.options[0]);
        const specKey = selectedOptions.join('_');
        const specText = selectedOptions.join(' / ');
        const price = dish.skuPrices[specKey] || dish.price;
        this.setData({ selectedIndexes, selectedOptions, specKey, specText, currentPrice: price, canConfirm: dish.specs.length === selectedIndexes.length });
      }
    },

    onSpecOptionTap(e) {
      const { dimIndex, optIndex } = e.currentTarget.dataset;
      const { dish } = this.properties;
      const selectedIndexes = [...this.data.selectedIndexes];
      const selectedOptions = [...this.data.selectedOptions];
      selectedIndexes[dimIndex] = optIndex;
      selectedOptions[dimIndex] = dish.specs[dimIndex].options[optIndex];
      const specKey = selectedOptions.join('_');
      const specText = selectedOptions.join(' / ');
      const price = dish.skuPrices[specKey] || dish.price;
      const canConfirm = selectedIndexes.every(idx => idx >= 0);
      this.setData({ selectedIndexes, selectedOptions, specKey, specText, currentPrice: price, canConfirm });
    },

    onDecrease() { if (this.data.quantity > 1) this.setData({ quantity: this.data.quantity - 1 }); },
    onIncrease() { this.setData({ quantity: this.data.quantity + 1 }); },

    onConfirm() {
      if (!this.data.canConfirm) { wx.showToast({ title: '请选择完整规格', icon: 'none' }); return; }
      this.triggerEvent('confirm', { dish: this.properties.dish, specKey: this.data.specKey, specText: this.data.specText, price: this.data.currentPrice, quantity: this.data.quantity });
    },

    onClose() { this.triggerEvent('close'); },
    onStopPropagation() {},
  },
});
