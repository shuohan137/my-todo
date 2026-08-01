export type Priority = 'urgent' | 'high' | 'medium' | 'low';

export interface Todo {
  id: string;
  text: string;
  done: boolean;
  priority: Priority;
  dueDate: string; // 'YYYY-MM-DD' or ''
}

export type Filter = 'all' | 'active' | 'completed';
