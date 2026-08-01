import type { Language } from '../types/i18n';

type TranslationValue = string | ((...args: string[]) => string);
type TranslationTree = { [key: string]: TranslationValue | TranslationTree };

const zh: TranslationTree = {
  header: {
    title: '我的待办事项',
    subtitle: '保持专注，完成每一件事',
  },
  input: {
    placeholder: '输入新的待办事项…',
    addButton: '＋ 添加',
    priorityLabel: '优先级',
    dueDateLabel: '截止日期',
  },
  priority: {
    urgent: '紧急',
    high: '高',
    medium: '中',
    low: '低',
  },
  filter: {
    all: '全部',
    active: '待完成',
    completed: '已完成',
  },
  stats: {
    remaining: '剩余 {count} 项',
    clearCompleted: '清除已完成',
  },
  empty: {
    all: '还没有待办事项',
    active: '没有待完成事项',
    completed: '没有已完成事项',
    hint: '在上面添加你的第一个任务吧',
  },
  footer: {
    text: '点击文字可编辑 · 勾选即完成',
  },
  date: {
    overdue: '已逾期',
    due: '截止',
  },
  todo: {
    edit: '编辑',
    delete: '删除',
  },
  lang: {
    switchTo: 'EN',
  },
};

const en: TranslationTree = {
  header: {
    title: 'My Todo List',
    subtitle: 'Stay focused, get things done',
  },
  input: {
    placeholder: 'What needs to be done?',
    addButton: '+ Add',
    priorityLabel: 'Priority',
    dueDateLabel: 'Due Date',
  },
  priority: {
    urgent: 'Urgent',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
  },
  filter: {
    all: 'All',
    active: 'Active',
    completed: 'Completed',
  },
  stats: {
    remaining: '{count} item(s) remaining',
    clearCompleted: 'Clear completed',
  },
  empty: {
    all: 'No todos yet',
    active: 'No active todos',
    completed: 'No completed todos',
    hint: 'Add your first task above',
  },
  footer: {
    text: 'Click text to edit · Check to complete',
  },
  date: {
    overdue: 'Overdue',
    due: 'Due',
  },
  todo: {
    edit: 'Edit',
    delete: 'Delete',
  },
  lang: {
    switchTo: '中文',
  },
};

export const translations: Record<Language, TranslationTree> = { zh, en };
