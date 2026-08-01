// 餐位预订页
var mockData = require('../../utils/mock-data');

Page({
  data: {
    tables: [],
    storeName: '',
    // 筛选
    filterType: 'all', // all | hall | booth | balcony | private
    // 选中的桌位
    selectedTable: null,
    // 预订表单
    form: {
      name: '',
      phone: '',
      date: '',
      time: '',
      guests: 2,
      remark: ''
    },
    // 提交中
    submitting: false,
    // 预订成功
    reserved: false,
    reservationId: '',
  },

  onLoad: function() {
    var app = getApp();
    if (!app.globalData.currentStore) {
      wx.showToast({ title: '请先选择门店', icon: 'none' });
      setTimeout(function() { wx.navigateBack(); }, 1000);
      return;
    }
    var store = app.globalData.currentStore;
    this.setData({ storeName: store.name });
    wx.setNavigationBarTitle({ title: '预订餐位 · ' + store.shortName });
    this.loadTables();

    // 默认日期设为今天，时间设为下一整点
    var now = new Date();
    var dateStr = now.getFullYear() + '-' +
      String(now.getMonth() + 1).padStart(2, '0') + '-' +
      String(now.getDate()).padStart(2, '0');
    var nextHour = (now.getHours() + 1) % 24;
    var timeStr = String(nextHour).padStart(2, '0') + ':00';
    this.setData({
      'form.date': dateStr,
      'form.time': timeStr
    });
  },

  loadTables: function() {
    var app = getApp();
    var tables = mockData.getTables(app.globalData.currentStore._id);
    this.setData({ tables: tables });
  },

  // 筛选类型
  onFilterChange: function(e) {
    this.setData({ filterType: e.currentTarget.dataset.type });
  },

  // 选择桌位
  onSelectTable: function(e) {
    var tableId = e.currentTarget.dataset.id;
    var table = this.data.tables.find(function(t) { return t._id === tableId; });
    if (!table || table.status !== 'free') {
      wx.showToast({ title: '该桌位不可预订', icon: 'none' });
      return;
    }
    this.setData({ selectedTable: table });
  },

  // 取消选择
  onClearTable: function() {
    this.setData({ selectedTable: null });
  },

  // 表单修改
  onNameInput: function(e) { this.setData({ 'form.name': e.detail.value }); },
  onPhoneInput: function(e) { this.setData({ 'form.phone': e.detail.value }); },
  onDateChange: function(e) { this.setData({ 'form.date': e.detail.value }); },
  onTimeChange: function(e) { this.setData({ 'form.time': e.detail.value }); },

  onGuestsMinus: function() {
    if (this.data.form.guests > 1) this.setData({ 'form.guests': this.data.form.guests - 1 });
  },
  onGuestsPlus: function() {
    this.setData({ 'form.guests': this.data.form.guests + 1 });
  },
  onRemarkInput: function(e) { this.setData({ 'form.remark': e.detail.value }); },

  // 提交预订
  onSubmit: function() {
    if (this.data.submitting) return;
    var form = this.data.form;
    if (!form.name.trim()) { wx.showToast({ title: '请输入预订人姓名', icon: 'none' }); return; }
    if (!form.phone.trim() || !/^1[3-9]\d{9}$/.test(form.phone.trim())) { wx.showToast({ title: '请输入有效手机号', icon: 'none' }); return; }
    if (!this.data.selectedTable) { wx.showToast({ title: '请选择桌位', icon: 'none' }); return; }

    this.setData({ submitting: true });
    var self = this;
    var app = getApp();

    // 模拟提交
    setTimeout(function() {
      try {
        var reservation = mockData.createReservation({
          storeId: app.globalData.currentStore._id,
          storeName: app.globalData.currentStore.name,
          tableId: self.data.selectedTable._id,
          tableName: self.data.selectedTable.name,
          name: form.name.trim(),
          phone: form.phone.trim(),
          date: form.date,
          time: form.time,
          guests: form.guests,
          remark: form.remark.trim()
        });

        self.setData({
          submitting: false,
          reserved: true,
          reservationId: reservation._id
        });
      } catch (e) {
        self.setData({ submitting: false });
        wx.showToast({ title: '预订失败，请重试', icon: 'none' });
      }
    }, 800);
  },

  // 返回
  onBack: function() {
    wx.navigateBack();
  },

  // 预订完成返回
  onDone: function() {
    wx.navigateBack();
  },
});
