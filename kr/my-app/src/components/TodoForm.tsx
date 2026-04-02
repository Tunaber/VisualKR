import React, { useState } from 'react';

interface TodoFormProps {
  onAdd: (title: string, description: string) => void;
}

const TodoForm: React.FC<TodoFormProps> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title.trim(), description.trim());
      setTitle('');
      setDescription('');
      setIsExpanded(false);
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <input
          type="text"
          placeholder="Что нужно сделать?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setIsExpanded(true)}
          className="title-input"
        />
        <button type="submit" className="add-button">
          Добавить
        </button>
      </div>
      
      {isExpanded && (
        <textarea
          placeholder="Описание задачи (необязательно)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="description-input"
          rows={3}
        />
      )}
    </form>
  );
};

export default TodoForm;