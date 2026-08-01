// 地址管理
Page({
  data: {
    addresses: [],
    isSelectMode: false, // 是否从订单页选择地址
  },

  onLoad(options) {
    if (options.select === '1') {
      this.setData({ isSelectMode: true });
    }
    this.loadAddresses();
  },

  onShow() {
    this.loadAddresses();
  },

  loadAddresses() {
    const addresses = wx.getStorageSync('addresses') || [];
    this.setData({ addresses });
  },

  // 新增地址
  onAddAddress() {
    this.editAddress(null);
  },

  // 编辑地址
  onEditAddress(e) {
    const index = e.currentTarget.dataset.index;
    this.editAddress(this.data.addresses[index]);
  },

  // 编辑/新增弹窗
  editAddress(addr) {
    const isNew = !addr;
    wx.showModal({
      title: isNew ? '新增地址' : '编辑地址',
      editable: true,
      placeholderText: '请在弹出的输入框中依次输入姓名、电话、地址（用|分隔）',
      content: addr ? `${addr.name}|${addr.phone}|${addr.detail}` : '',
      success: (res) => {
        if (res.confirm && res.content) {
          const parts = res.content.split('|');
          if (parts.length < 3) {
            wx.showToast({ title: '格式：姓名|电话|地址', icon: 'none' });
            return;
          }

          const newAddr = {
            _id: addr ? addr._id : 'addr_' + Date.now(),
            name: parts[0].trim(),
            phone: parts[1].trim(),
            detail: parts[2].trim(),
            isDefault: addr ? addr.isDefault : false,
          };

          let addresses = this.data.addresses;
          if (addr) {
            const idx = addresses.findIndex(a => a._id === addr._id);
            if (idx >= 0) addresses[idx] = newAddr;
          } else {
            addresses.push(newAddr);
            if (addresses.length === 1) newAddr.isDefault = true;
          }

          wx.setStorageSync('addresses', addresses);
          this.loadAddresses();
          wx.showToast({ title: isNew ? '地址已添加' : '地址已更新', icon: 'success' });
        }
      },
    });
  },

  // 删除地址
  onDeleteAddress(e) {
    const index = e.currentTarget.dataset.index;
    wx.showModal({
      title: '删除地址',
      content: '确定要删除该地址吗？',
      success: (res) => {
        if (res.confirm) {
          const addresses = this.data.addresses;
          addresses.splice(index, 1);
          wx.setStorageSync('addresses', addresses);
          this.loadAddresses();
          wx.showToast({ title: '已删除', icon: 'success' });
        }
      },
    });
  },

  // 设为默认
  onSetDefault(e) {
    const index = e.currentTarget.dataset.index;
    const addresses = this.data.addresses.map((a, i) => ({
      ...a,
      isDefault: i === index,
    }));
    wx.setStorageSync('addresses', addresses);
    this.loadAddresses();
  },

  // 选择地址返回
  onSelectAddress(e) {
    if (!this.data.isSelectMode) return;
    const index = e.currentTarget.dataset.index;
    const addr = this.data.addresses[index];
    // 将选中的地址存到全局
    getApp().globalData.selectedAddress = addr;
    wx.navigateBack();
  },
});
