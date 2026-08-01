import { useTodos } from './hooks/useTodos';
import Header from './components/Header/Header';
import TodoInput from './components/TodoInput/TodoInput';
import FilterBar from './components/FilterBar/FilterBar';
import TodoStats from './components/TodoStats/TodoStats';
import TodoList from './components/TodoList/TodoList';
import EmptyState from './components/EmptyState/EmptyState';
import Footer from './components/Footer/Footer';
import styles from './App.module.css';

export default function App() {
  const {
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
  } = useTodos();

  return (
    <div className={styles.appContainer}>
      <Header />
      <TodoInput
        onAdd={(text, priority, dueDate) => addTodo(text, priority, dueDate)}
      />
      <FilterBar current={filter} onChange={setFilter} />
      <TodoStats
        remaining={remaining}
        completedCount={completedCount}
        onClearCompleted={clearCompleted}
      />
      {filteredTodos.length === 0 ? (
        <EmptyState filter={filter} />
      ) : (
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onEdit={editTodo}
          onDelete={deleteTodo}
          onEditPriority={updatePriority}
          onEditDueDate={updateDueDate}
        />
      )}
      <Footer />
    </div>
  );
}
