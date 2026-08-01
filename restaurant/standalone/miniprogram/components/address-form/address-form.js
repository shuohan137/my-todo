// 智能地址表单组件 — 支持粘贴识别、标签、默认地址
Component({
  properties: {
    // 编辑模式：传入已有地址
    editAddress: {
      type: Object,
      value: null,
    },
    // 是否显示
    visible: {
      type: Boolean,
      value: false,
    },
  },

  data: {
    // 表单字段
    name: '',
    phone: '',
    detail: '',
    tag: '',
    isDefault: false,

    // 智能识别输入
    pasteText: '',

    // 标签选项
    tagOptions: [
      { key: '家', label: '🏠 家' },
      { key: '学校', label: '🏫 学校' },
      { key: '公司', label: '🏢 公司' },
      { key: '', label: '无标签' },
    ],

    // 自定义标签
    showCustomTag: false,
    customTag: '',
  },

  observers: {
    'visible, editAddress'(visible, editAddress) {
      if (visible) {
        if (editAddress) {
          // 编辑模式：回填数据
          const tag = editAddress.tag || '';
          const isCustomTag = tag && !['家', '学校', '公司'].includes(tag);
          this.setData({
            name: editAddress.name || '',
            phone: editAddress.phone || '',
            detail: editAddress.detail || '',
            tag: isCustomTag ? '' : tag,
            isDefault: editAddress.isDefault || false,
            pasteText: '',
            showCustomTag: isCustomTag,
            customTag: isCustomTag ? tag : '',
          });
        } else {
          // 新增模式：清空
          this.setData({
            name: '', phone: '', detail: '', tag: '', isDefault: false,
            pasteText: '', showCustomTag: false, customTag: '',
          });
        }
      }
    },
  },

  methods: {
    // ====== 智能识别 ======

    onPasteInput(e) {
      this.setData({ pasteText: e.detail.value });
    },

    // 智能解析粘贴文本
    onParseAddress() {
      const text = this.data.pasteText.trim();
      if (!text) {
        wx.showToast({ title: '请先粘贴地址信息', icon: 'none' });
        return;
      }

      const parsed = this.parseAddressText(text);

      this.setData({
        name: parsed.name,
        phone: parsed.phone,
        detail: parsed.detail,
      });

      if (parsed.name || parsed.phone || parsed.detail) {
        wx.showToast({ title: '识别成功 ✓', icon: 'success', duration: 1200 });
      } else {
        wx.showToast({ title: '未能识别，请手动填写', icon: 'none' });
      }
    },

    // 核心解析逻辑
    parseAddressText(text) {
      let name = '';
      let phone = '';
      let detail = '';

      // 1. 尝试提取手机号码 (中国大陆)
      const phoneRegex = /1[3-9]\d{9}/g;
      const phones = text.match(phoneRegex);

      if (phones && phones.length > 0) {
        phone = phones[0];
      }

      // 也尝试座机号
      if (!phone) {
        const landlineRegex = /0\d{2,3}[-\s]?\d{7,8}/g;
        const landlines = text.match(landlineRegex);
        if (landlines && landlines.length > 0) {
          phone = landlines[0].replace(/\s/g, '');
        }
      }

      // 2. 尝试提取姓名
      // 常见模式：
      //   "收货人：张三" / "姓名：张三" / "联系人：张三"
      //   "张三 13800138000"  (2-4个中文字在手机号前)
      //   "13800138000 张三"

      const nameLabels = ['收货人：', '收货人:', '姓名：', '姓名:', '联系人：', '联系人:', '收件人：', '收件人:'];
      for (const label of nameLabels) {
        if (text.includes(label)) {
          const start = text.indexOf(label) + label.length;
          let end = start;
          // 取2-4个中文字符，或到空格/逗号/换行为止
          const rest = text.slice(start);
          const nameMatch = rest.match(/^[一-龥·•]{2,4}/);
          if (nameMatch) {
            name = nameMatch[0];
            break;
          }
        }
      }

      if (!name && phone) {
        // 在电话号码附近找2-4个中文字符
        const phoneIdx = text.indexOf(phone);

        // 手机号前面找
        const before = text.slice(Math.max(0, phoneIdx - 8), phoneIdx);
        const beforeName = before.match(/[一-龥·•]{2,4}$/);
        if (beforeName) {
          name = beforeName[0];
        }

        // 手机号后面找
        if (!name) {
          const after = text.slice(phoneIdx + phone.length, phoneIdx + phone.length + 8);
          const afterName = after.match(/^[一-龥·•]{2,4}/);
          if (afterName) {
            name = afterName[0];
          }
        }
      }

      // 3. 提取详细地址
      // 移除姓名和电话后的剩余文本就是地址
      detail = text;

      // 去掉已知的标签前缀
      const allLabels = [...nameLabels, '电话：', '电话:', '手机：', '手机:', '地址：', '地址:', '收货地址：', '收货地址:'];
      for (const label of allLabels) {
        detail = detail.split(label).join(' ');
      }

      if (phone) detail = detail.replace(phone, '');
      if (name) detail = detail.replace(name, '');

      // 清理多余的分隔符和空白
      detail = detail
        .replace(/[,，\n\r]+/g, ' ')
        .replace(/\s{2,}/g, ' ')
        .trim();

      return { name, phone, detail };
    },

    // ====== 表单操作 ======

    onNameInput(e) { this.setData({ name: e.detail.value }); },
    onPhoneInput(e) { this.setData({ phone: e.detail.value }); },
    onDetailInput(e) { this.setData({ detail: e.detail.value }); },

    // 选择标签
    onTagTap(e) {
      const key = e.currentTarget.dataset.key;
      if (key === '') {
        // "无标签"
        this.setData({ tag: '', showCustomTag: false, customTag: '' });
      } else {
        this.setData({ tag: key, showCustomTag: false, customTag: '' });
      }
    },

    // 自定义标签
    onCustomTag() {
      this.setData({ showCustomTag: true, tag: 'custom' });
    },
    onCustomTagInput(e) {
      this.setData({ customTag: e.detail.value });
    },

    // 默认地址
    onDefaultToggle() {
      this.setData({ isDefault: !this.data.isDefault });
    },

    // 保存
    onSave() {
      const { name, phone, detail, tag, showCustomTag, customTag, isDefault } = this.data;

      if (!name.trim()) { wx.showToast({ title: '请输入收货人姓名', icon: 'none' }); return; }
      if (!phone.trim() || !this.validatePhone(phone.trim())) {
        wx.showToast({ title: '请输入有效手机号', icon: 'none' }); return;
      }
      if (!detail.trim()) { wx.showToast({ title: '请输入详细地址', icon: 'none' }); return; }

      const finalTag = showCustomTag ? customTag.trim() : tag;

      this.triggerEvent('save', {
        name: name.trim(),
        phone: phone.trim(),
        detail: detail.trim(),
        tag: finalTag,
        isDefault,
      });
    },

    // 取消
    onCancel() {
      this.triggerEvent('cancel');
    },

    // 阻止冒泡
    onStopPropagation() {},

    // 简单手机号校验
    validatePhone(phone) {
      return /^1[3-9]\d{9}$/.test(phone) || /^0\d{2,3}[-\s]?\d{7,8}$/.test(phone);
    },
  },
});
