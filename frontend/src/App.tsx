import { useEffect, useState } from "react";
import axios from 'axios';
import type { Todo } from './types/todo';
import './App.css';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [deleteId, setDeleteId] = useState<number | null>(null);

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

  const startEditing = (todo: Todo) => {
    setEditingId(todo.id);
    setEditTitle(todo.title);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditTitle('');
  };

  const saveEdit = async (id: number) => {
    if (!editTitle.trim()) return;

    try{
      const response = await axios.put(`${API_URL}/${id}`, { title: editTitle });
      setTodos(todos.map(todo => todo.id === id ? { ...todo, title: response.data.title } : todo));
      setEditingId(null);
    } catch(error) {
      console.error("Gagal simpan edit:", error);
    }
  };

  const confirmDelete = (id: number) => {
    setDeleteId(id);
  };

  const executeDelete = async () => {
    if(deleteId === null) return;
    try {
      await axios.delete(`${API_URL}/${deleteId}`);
      setTodos(todos.filter(todo => todo.id !== deleteId));
      setDeleteId(null);
    } catch (error) {
      console.error("Gagal menghapus:", error);
    }
  };

  return (
     <div className="container">
      <h1 className="title">✨ Daily Tasks</h1>

      <form onSubmit={addTodo} className="input-group">
        <input
          type="text"
          className="input-field"
          placeholder="Tulis rencana hari ini..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit" className="btn-add" disabled={!title}>
          +
        </button>
      </form>

      {loading ? (
        <p style={{ textAlign: "center", color: "#a0aec0" }}>Memuat data...</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className={`todo-item ${todo.is_completed ? 'completed' : ''}`}>
              
              <div className="todo-content">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={todo.is_completed}
                  onChange={() => toggleTodo(todo.id, todo.is_completed)}
                />

                {editingId === todo.id ? (
                  <input 
                    type="text" 
                    className="edit-input"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    autoFocus
                  />
                ) : (
                  <span className={`todo-text ${todo.is_completed ? 'completed-text' : ''}`}>
                    {todo.title}
                  </span>
                )}
              </div>

              <div className="action-buttons">
                {editingId === todo.id ? (
                  <>
                    <button onClick={() => saveEdit(todo.id)} className="btn-icon btn-save">✓</button>
                    <button onClick={cancelEditing} className="btn-icon btn-edit">✕</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEditing(todo)} className="btn-icon btn-edit">✎</button>
                    <button onClick={() => confirmDelete(todo.id)} className="btn-icon btn-delete">🗑</button>
                  </>
                )}
              </div>

            </li>
          ))}
          
          {todos.length === 0 && (
            <div style={{ textAlign: 'center', marginTop: '40px', opacity: 0.6 }}>
              <p>Belum ada tugas. Santai dulu! ☕</p>
            </div>
          )}
        </ul>
      )}

      {deleteId !== null && (
        <div className="modal-overlay" onClick={() => setDeleteId(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title">Hapus Tugas?</h2>
            <p className="modal-desc">Yakin nih mau menghapus tugas ini? Data yang dihapus tidak bisa kembali lho.</p>
            <div className="modal-actions">
              <button className="btn-modal-cancel" onClick={() => setDeleteId(null)}>Batal</button>
              <button className="btn-modal-confirm" onClick={executeDelete}>Ya, Hapus!</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;