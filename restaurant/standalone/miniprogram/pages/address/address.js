// 地址管理
Page({
  data: {
    addresses: [],
    isSelectMode: false,
    showForm: false,
    editingAddress: null,
  },

  onLoad(options) {
    if (options.select === '1') this.setData({ isSelectMode: true });
    this.loadAddresses();
  },
  onShow() { this.loadAddresses(); },

  loadAddresses() {
    this.setData({ addresses: wx.getStorageSync('addresses') || [] });
  },

  // 新增地址
  onAddAddress() {
    this.setData({ showForm: true, editingAddress: null });
  },

  // 编辑地址
  onEditAddress(e) {
    const addr = this.data.addresses[e.currentTarget.dataset.index];
    this.setData({ showForm: true, editingAddress: addr });
  },

  // 表单保存
  onAddressSave(e) {
    const data = e.detail;
    let addresses = [...this.data.addresses];

    if (data.isDefault) {
      addresses.forEach(a => a.isDefault = false);
    }

    if (this.data.editingAddress) {
      // 编辑模式
      const idx = addresses.findIndex(a => a._id === this.data.editingAddress._id);
      if (idx >= 0) {
        addresses[idx] = { ...addresses[idx], ...data };
      }
    } else {
      // 新增模式
      const newAddr = {
        _id: 'addr_' + Date.now(),
        name: data.name,
        phone: data.phone,
        detail: data.detail,
        tag: data.tag || '',
        isDefault: data.isDefault,
      };
      if (addresses.length === 0) newAddr.isDefault = true;
      addresses.push(newAddr);
    }

    wx.setStorageSync('addresses', addresses);
    this.setData({ showForm: false, editingAddress: null });
    this.loadAddresses();
    wx.showToast({ title: this.data.editingAddress ? '地址已更新' : '地址已添加', icon: 'success' });
  },

  // 表单取消
  onAddressCancel() {
    this.setData({ showForm: false, editingAddress: null });
  },

  // 删除地址
  onDeleteAddress(e) {
    const index = e.currentTarget.dataset.index;
    wx.showModal({
      title: '删除地址', content: '确定要删除该地址吗？',
      success: (res) => {
        if (res.confirm) {
          const addresses = [...this.data.addresses];
          addresses.splice(index, 1);
          wx.setStorageSync('addresses', addresses);
          this.loadAddresses();
        }
      },
    });
  },

  // 设为默认
  onSetDefault(e) {
    const index = e.currentTarget.dataset.index;
    const addresses = this.data.addresses.map((a, i) => ({ ...a, isDefault: i === index }));
    wx.setStorageSync('addresses', addresses);
    this.loadAddresses();
  },

  // 选择地址返回
  onSelectAddress(e) {
    if (!this.data.isSelectMode) return;
    getApp().globalData.selectedAddress = this.data.addresses[e.currentTarget.dataset.index];
    wx.navigateBack();
  },
});
