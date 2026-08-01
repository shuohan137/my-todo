import { useState, useRef, useCallback, useMemo, type KeyboardEvent } from 'react';
import type { Todo, Priority } from '../../types/todo';
import { useT } from '../../i18n/I18nContext';
import styles from './TodoItem.module.css';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (id: string, text: string) => void;
  onDelete: (id: string) => void;
  onEditPriority: (id: string, priority: Priority) => void;
  onEditDueDate: (id: string, dueDate: string) => void;
}

const PRIORITY_ORDER: Priority[] = ['low', 'medium', 'high', 'urgent'];

function cyclePriority(p: Priority): Priority {
  const idx = PRIORITY_ORDER.indexOf(p);
  return PRIORITY_ORDER[(idx + 1) % 4];
}

export default function TodoItem({
  todo,
  onToggle,
  onEdit,
  onDelete,
  onEditPriority,
  onEditDueDate,
}: Props) {
  const t = useT();
  const [isEditing, setIsEditing] = useState(false);
  const textRef = useRef<HTMLSpanElement>(null);

  // Overdue check: not done, has due date, and due date is before today
  const todayString = useMemo(
    () => new Date().toISOString().slice(0, 10),
    [],
  );
  const isOverdue = todo.dueDate && !todo.done && todo.dueDate < todayString;

  const startEdit = useCallback(() => {
    if (isEditing) return;
    setIsEditing(true);
    requestAnimationFrame(() => {
      const span = textRef.current;
      if (!span) return;
      span.focus();
      const range = document.createRange();
      range.selectNodeContents(span);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
    });
  }, [isEditing]);

  const finishEdit = useCallback(() => {
    setIsEditing(false);
    const span = textRef.current;
    if (!span) return;
    const newText = span.textContent?.trim();
    if (!newText) {
      onDelete(todo.id);
    } else if (newText !== todo.text) {
      onEdit(todo.id, newText);
    } else {
      span.textContent = todo.text;
    }
  }, [todo.id, todo.text, onEdit, onDelete]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLSpanElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        textRef.current?.blur();
      } else if (e.key === 'Escape') {
        if (textRef.current) {
          textRef.current.textContent = todo.text;
        }
        textRef.current?.blur();
      }
    },
    [todo.text],
  );

  return (
    <li
      className={`${styles.todoItem} ${todo.done ? styles.completed : ''}`}
    >
      <div className={styles.checkWrapper}>
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
        />
      </div>

      {/* Priority badge — click to cycle */}
      <span
        className={`${styles.priorityBadge} ${styles[todo.priority]}`}
        onClick={() => onEditPriority(todo.id, cyclePriority(todo.priority))}
        title={`${t(`priority.${todo.priority}`)} — ${t('todo.edit')}`}
      >
        {t(`priority.${todo.priority}`)}
      </span>

      <span
        ref={textRef}
        className={styles.todoText}
        contentEditable={isEditing}
        suppressContentEditableWarning
        onBlur={finishEdit}
        onKeyDown={handleKeyDown}
        onClick={startEdit}
        role="textbox"
        tabIndex={0}
      >
        {todo.text}
      </span>

      {/* Due date */}
      <input
        type="date"
        className={`${styles.dueDateInput} ${isOverdue ? styles.overdue : ''} ${todo.dueDate ? styles.hasDate : styles.noDate}`}
        value={todo.dueDate}
        onChange={(e) => onEditDueDate(todo.id, e.target.value)}
        title={isOverdue ? t('date.overdue') : t('date.due')}
      />

      <div className={styles.todoActions}>
        <button
          className={`${styles.btnIcon} ${styles.btnEdit}`}
          onClick={startEdit}
          title={t('todo.edit')}
        >
          ✏️
        </button>
        <button
          className={`${styles.btnIcon} ${styles.btnDelete}`}
          onClick={() => onDelete(todo.id)}
          title={t('todo.delete')}
        >
          🗑️
        </button>
      </div>
    </li>
  );
}
