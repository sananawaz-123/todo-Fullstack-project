import { useEffect, useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const loadTodos = async () => {
    const res = await fetch("http://localhost:8080/api/todos");
    setTodos(await res.json());
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const addTodo = async () => {
    if (!title.trim()) {
      alert("Title is required");
      return;
    }

    await fetch("http://localhost:8080/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: title, description: "", completed: false }),
    });

    setTitle("");
    loadTodos();
  };

  const deleteTodo = async (id) => {
    await fetch(`http://localhost:8080/api/todos/${id}`, { method: "DELETE" });
    loadTodos();
  };

  const toggleTodo = async (todo) => {
    await fetch(`http://localhost:8080/api/todos/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...todo, completed: !todo.completed }),
    });
    loadTodos();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Todo App</h2>

      <input
        placeholder="Enter todo title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((t) => (
          <li key={t.id}>
            <span
              onClick={() => toggleTodo(t)}
              style={{
                cursor: "pointer",
                textDecoration: t.completed ? "line-through" : "none",
              }}
            >
              {t.title}
            </span>

            <button onClick={() => deleteTodo(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
