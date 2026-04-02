import React, { useState, useEffect } from 'react';
import { Todo, FilterType } from './types/todo';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import TodoFilters from './components/TodoFilters';
import './App.css';

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title: string, description: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      title,
      description,
      status: 'not_started',
      createdAt: new Date(),
    };
    setTodos([newTodo, ...todos]);
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleStatus = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id
        ? { ...todo, status: todo.status === 'not_started' ? 'started' : 'not_started' }
        : todo
    ));
  };

  const filteredTodos = todos.filter(todo => {
    // Фильтр по статусу
    if (filter === 'completed' && todo.status !== 'started') return false;
    if (filter === 'not_completed' && todo.status !== 'not_started') return false;
    
    // Поиск по названию или описанию
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return todo.title.toLowerCase().includes(query) || 
             todo.description.toLowerCase().includes(query);
    }
    
    return true;
  });

  // Подсчет статистики
  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.status === 'started').length;
  const notCompletedTodos = todos.filter(todo => todo.status === 'not_started').length;

  return (
    <div className="app">
      <div className="container">
        <h1>📝 Мои задачи</h1>
        
        <TodoForm onAdd={addTodo} />
        
        <TodoFilters
          currentFilter={filter}
          onFilterChange={setFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        
        <TodoList
          todos={filteredTodos}
          onDelete={deleteTodo}
          onToggleStatus={toggleStatus}
        />
        
        {/* Блок статистики */}
        <div className="stats">
          <span>📊 Всего: {totalTodos}</span>
          <span>✅ Выполнено: {completedTodos}</span>
          <span>⭕ Не выполнено: {notCompletedTodos}</span>
        </div>
        
        {filteredTodos.length === 0 && (
          <div className="empty-state">
            <p>Задач не найдено</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;