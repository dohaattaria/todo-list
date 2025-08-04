import React, { useState, useEffect } from 'react';
import TodoItem from '../components/TodoItem';
import { useNavigate } from 'react-router-dom';

function Todo() {
  const [todos, setTodos] = useState(JSON.parse(localStorage.getItem('todos')) || []);
  const [task, setTask] = useState('');
  const navigate = useNavigate();

  const addTodo = () => {
    if (task.trim()) {
      const newTodos = [...todos, { text: task, done: false }];
      setTodos(newTodos);
      localStorage.setItem('todos', JSON.stringify(newTodos));
      setTask('');
    }
  };

  const toggleTheme = () => {
    const current = localStorage.getItem('theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', current);
    window.location.reload();
  };

  const logout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="todo">
      <h2>Todo List</h2>
      <input value={task} onChange={(e) => setTask(e.target.value)} placeholder="Add Task" />
      <button onClick={addTodo}>Add</button>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <button onClick={logout}>Logout</button>
      <div>
        {todos.map((todo, i) => (
          <TodoItem key={i} index={i} todo={todo} todos={todos} setTodos={setTodos} />
        ))}
      </div>
    </div>
  );
}

export default Todo;
