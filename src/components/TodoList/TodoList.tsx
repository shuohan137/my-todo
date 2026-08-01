import type { Todo, Priority } from '../../types/todo';
import TodoItem from '../TodoItem/TodoItem';
import styles from './TodoList.module.css';

interface Props {
  todos: Todo[];
  onToggle: (id: string) => void;
  onEdit: (id: string, text: string) => void;
  onDelete: (id: string) => void;
  onEditPriority: (id: string, priority: Priority) => void;
  onEditDueDate: (id: string, dueDate: string) => void;
}

export default function TodoList({
  todos,
  onToggle,
  onEdit,
  onDelete,
  onEditPriority,
  onEditDueDate,
}: Props) {
  return (
    <ul className={styles.todoList}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          onEditPriority={onEditPriority}
          onEditDueDate={onEditDueDate}
        />
      ))}
    </ul>
  );
}
