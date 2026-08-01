import { useState, useCallback, useMemo, useEffect } from 'react';
import type { Todo, Filter, Priority } from '../types/todo';

const STORAGE_KEY = 'my-todo-items';

function genId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>('all');

  // Load from localStorage on mount, normalize legacy data
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: Todo[] = JSON.parse(raw);
        const normalized = parsed.map((t) => ({
          ...t,
          priority: t.priority || 'medium',
          dueDate: t.dueDate || '',
        }));
        setTodos(normalized);
      }
    } catch {
      // ignore corrupt data
    }
  }, []);

  // Persist
  const persist = useCallback((newTodos: Todo[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newTodos));
  }, []);

  // Priority sort order: urgent(0) > high(1) > medium(2) > low(3)
  const PRIORITY_ORDER: Record<Priority, number> = {
    urgent: 0,
    high: 1,
    medium: 2,
    low: 3,
  };

  // Derived — filtered + sorted
  const filteredTodos = useMemo(() => {
    let result: Todo[];
    if (filter === 'active') result = todos.filter((t) => !t.done);
    else if (filter === 'completed') result = todos.filter((t) => t.done);
    else result = todos;

    // Sort: priority first, then due date (earlier first, no-date last)
    return [...result].sort((a, b) => {
      const pDiff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      if (pDiff !== 0) return pDiff;
      // Same priority → sort by due date
      if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
      if (a.dueDate) return -1; // a has date, b doesn't → a first
      if (b.dueDate) return 1;  // b has date, a doesn't → b first
      return 0; // both no date → keep relative order
    });
  }, [todos, filter]);

  const remaining = useMemo(
    () => todos.filter((t) => !t.done).length,
    [todos],
  );

  const completedCount = useMemo(
    () => todos.length - remaining,
    [todos.length, remaining],
  );

  // CRUD
  const addTodo = useCallback(
    (text: string, priority: Priority = 'medium', dueDate: string = '') => {
      const newTodo: Todo = { id: genId(), text, done: false, priority, dueDate };
      setTodos((prev) => {
        const next = [newTodo, ...prev];
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const toggleTodo = useCallback(
    (id: string) => {
      setTodos((prev) => {
        const next = prev.map((t) =>
          t.id === id ? { ...t, done: !t.done } : t,
        );
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const editTodo = useCallback(
    (id: string, text: string) => {
      setTodos((prev) => {
        const next = prev.map((t) => (t.id === id ? { ...t, text } : t));
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const deleteTodo = useCallback(
    (id: string) => {
      setTodos((prev) => {
        const next = prev.filter((t) => t.id !== id);
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const updatePriority = useCallback(
    (id: string, priority: Priority) => {
      setTodos((prev) => {
        const next = prev.map((t) =>
          t.id === id ? { ...t, priority } : t,
        );
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const updateDueDate = useCallback(
    (id: string, dueDate: string) => {
      setTodos((prev) => {
        const next = prev.map((t) =>
          t.id === id ? { ...t, dueDate } : t,
        );
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const clearCompleted = useCallback(() => {
    setTodos((prev) => {
      const next = prev.filter((t) => !t.done);
      persist(next);
      return next;
    });
  }, [persist]);

  return {
    filteredTodos,
    remaining,
    completedCount,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    editTodo,
    deleteTodo,
    updatePriority,
    updateDueDate,
    clearCompleted,
  };
}
