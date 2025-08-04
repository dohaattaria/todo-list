import React from 'react';

function TodoItem({ todo, index, todos, setTodos }) {
  const toggleDone = () => {
    const updated = [...todos];
    updated[index].done = !updated[index].done;
    setTodos(updated);
    localStorage.setItem('todos', JSON.stringify(updated));
  };

  const deleteTodo = () => {
    const updated = todos.filter((_, i) => i !== index);
    setTodos(updated);
    localStorage.setItem('todos', JSON.stringify(updated));
  };

  return (
    <div className="todo-item">
      <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
        {todo.text}
      </span>
      <div style={{ float: 'right' }}>
        <button onClick={toggleDone}>{todo.done ? 'Undo' : 'Done'}</button>
        <button onClick={deleteTodo}>Delete</button>
      </div>
    </div>
  );
}

export default TodoItem;
