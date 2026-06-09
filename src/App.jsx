import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);

  // CREATE / UPDATE
  const handleAdd = () => {
    if (!task.trim()) return;

    if (editId !== null) {
      setTodos(
        todos.map((t) =>
          t.id === editId ? { ...t, text: task } : t
        )
      );
      setEditId(null);
    } else {
      setTodos([
        ...todos,
        { id: Date.now(), text: task },
      ]);
    }

    setTask("");
  };

  // EDIT
  const handleEdit = (id) => {
    const item = todos.find((t) => t.id === id);
    setTask(item.text);
    setEditId(id);
  };

  // DELETE
  const handleDelete = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  return (
    <div className="container">

      <div className="todo-card">

        <h1>🔥 3D ToDo App</h1>

        {/* INPUT */}
        <div className="input-box">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter Task..."
          />

          <button onClick={handleAdd}>
            {editId ? "Update" : "Add"}
          </button>
        </div>

        {/* LIST */}
        <ul>
          {todos.map((t) => (
            <li key={t.id} className="todo-item">

              <span>{t.text}</span>

              <div>
                <button
                  className="edit"
                  onClick={() => handleEdit(t.id)}
                >
                  Edit
                </button>

                <button
                  className="delete"
                  onClick={() => handleDelete(t.id)}
                >
                  Delete
                </button>
              </div>

            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}

export default App;