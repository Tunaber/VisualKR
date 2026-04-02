import React, { useState } from 'react';
import { Todo } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onDelete, onToggleStatus }) => {
  const [isDescriptionOpen, setIsDescriptionOpen] = useState(false);

  const statusText = todo.status === 'started' ? '✅ Выполнено' : '⭕ Не выполнено';
  const statusClass = todo.status === 'started' ? 'status-completed' : 'status-not-completed';

  return (
    <div className="todo-item">
      <div className="todo-item-header">
        <div className="todo-item-left">
          <input
            type="checkbox"
            checked={todo.status === 'started'}
            onChange={() => onToggleStatus(todo.id)}
            className="status-checkbox"
          />
          <span 
            className={`todo-title ${todo.status === 'started' ? 'completed' : ''}`}
            onClick={() => setIsDescriptionOpen(!isDescriptionOpen)}
            style={{ cursor: 'pointer' }}
          >
            {todo.title}
          </span>
        </div>
        
        <div className="todo-item-right">
          <span className={`status-badge ${statusClass}`}>
            {statusText}
          </span>
          <button
            onClick={() => onDelete(todo.id)}
            className="delete-button"
            title="Удалить задачу"
          >
            🗑️
          </button>
        </div>
      </div>
      
      {isDescriptionOpen && todo.description && (
        <div className="todo-description">
          <p>{todo.description}</p>
        </div>
      )}
      
      {isDescriptionOpen && !todo.description && (
        <div className="todo-description">
          <p style={{ color: '#999', fontStyle: 'italic' }}>Нет описания</p>
        </div>
      )}
    </div>
  );
};

export default TodoItem;