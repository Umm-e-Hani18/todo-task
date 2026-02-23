import { useState } from "react";
import TodoItem from "./TodoItem";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  // ADD
  const addTodo = () => {
    if (!input.trim()) return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: input,
        completed: false,
        isEditing: false,
      },
    ]);
    setInput("");
  };

  // DELETE
  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // COMPLETE
  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // EDIT MODE
  const editTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, isEditing: true } : t
      )
    );
  };

  // SAVE EDIT
  const saveTodo = (id, newText) => {
    setTodos(
      todos.map((t) =>
        t.id === id
          ? { ...t, text: newText, isEditing: false }
          : t
      )
    );
  };

  return (
    <div className="todo-container">
      <h1>My Tasks ✨</h1>

      <div className="todo-input">
        <input
          placeholder="Add a task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addTodo}>+</button>
      </div>

      {/* GET / SHOW */}
      <div className="todo-list">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onDelete={deleteTodo}
            onToggle={toggleTodo}
            onEdit={editTodo}
            onSave={saveTodo}
          />
        ))}
      </div>
    </div>
  );
}