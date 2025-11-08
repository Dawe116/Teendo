import React, { useState } from 'react';


function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [editId, setEditId] = useState(null);
  const [status, setStatus] = useState('todo');

  const addTodo = e => {
    e.preventDefault();
    if (!input.trim()) return;
    if (editId !== null) {
      setTodos(todos.map((t, i) =>
        i === editId ? { ...t, text: input, status } : t
      ));
      setEditId(null);
    } else {
      setTodos([...todos, { text: input, status }]);
    }
    setInput('');
    setStatus('todo');
  };

  const editTodo = idx => {
    setEditId(idx);
    setInput(todos[idx].text);
    setStatus(todos[idx].status);
  };

  const deleteTodo = idx => {
    setTodos(todos.filter((_, i) => i !== idx));
  };

  const changeStatus = (idx, newStatus) => {
    setTodos(
      todos.map((t, i) => i === idx ? { ...t, status: newStatus } : t)
    );
  };

  return (
    <div>
      <h1>Teendők</h1>
      <form onSubmit={addTodo}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Új feladat..."
        />
        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
        >
          <option value="todo">Teendő</option>
          <option value="in progress">Folyamatban</option>
          <option value="done">Kész</option>
        </select>
        <button type="submit">{editId === null ? "Hozzáadás" : "Mentés"}</button>
      </form>
      <ul>
        {todos.map((t, idx) => (
          <li key={idx}>
            <span
              style={{
                textDecoration: t.status === "done" ? "line-through" : "none",
                color:
                  t.status === "done" ? "green" :
                  t.status === "in progress" ? "orange" : "black"
              }}
            >
              {t.text} [{t.status}]
            </span>
            <button onClick={() => changeStatus(idx, "todo")}>Teendő</button>
            <button onClick={() => changeStatus(idx, "in progress")}>Folyamatban</button>
            <button onClick={() => changeStatus(idx, "done")}>Kész</button>
            <button onClick={() => editTodo(idx)}>Szerkeszt</button>
            <button onClick={() => deleteTodo(idx)}>Töröl</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
