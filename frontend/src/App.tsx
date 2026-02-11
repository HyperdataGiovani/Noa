import { useEffect, useState } from "react";
import axios from 'axios';
import type { Todo } from './types/todo';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const API_URL = 'http://127.0.0.1:8000/api/todo';

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL);
      setTodos(response.data);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    try {
      const response = await axios.post(API_URL, {
        title: title,
        description: '-'
      });

      setTodos([response.data, ...todos]);
      setTitle('');
    } catch (error) {
      console.error("Gagal menambahkan data:", error);
    }
  };

  const toggleTodo = async (id: number, currentStatus: boolean) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, {
        is_completed: !currentStatus
      });

      setTodos(todos.map(todo =>
        todo.id === id ? { ...todo, is_completed: response.data.is_completed } : todo
      ));
    } catch (error) {
      console.error("Gagal update status:", error);
    }
  };

  const deleteTodo = async (id: number) => {
    if (!confirm('Yakin mau hapus')) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (error) {
      console.error("Gagal menghapus:", error);
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "50px auto", fontFamily: "sans-serif" }}>
      <h1>To-Do-List App</h1>

      <form onSubmit={addTodo} style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Hari ini kegiatannya apa?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ flex: 1, padding: "8px" }}
        />
        <button type="submit" disabled={!title} style={{ padding: "8px 16px" }}>
          Tambah Kegiatan
        </button>
      </form>

      {loading ? (
        <p>Yahaha...</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {todos.map((todo) => (
            <li key={todo.id} style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px",
              borderBottom: "1px solid #ccc",
              background: todo.is_completed ? "#f0f0f0" : "white"
            }}>

              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <input
                  type="checkbox"
                  checked={todo.is_completed}
                  onChange={() => toggleTodo(todo.id, todo.is_completed)}
                />
                <span style={{
                  textDecoration: todo.is_completed ? "line-through" : "none",
                  color: todo.is_completed ? "#888" : "#000"
                }}>
                  {todo.title}
                </span>
              </div>

              <button
                onClick={() => deleteTodo(todo.id)}
                style={{ background: "red", color: "white", border: "none", padding: "5px 10px", cursor: "pointer", borderRadius: "4px" }}>
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )
      }
    </div>
  )
}

export default App
