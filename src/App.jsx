import { useState, useEffect } from 'react'
import { useHarbor, LoginButton, LoginModal } from '@harbor-baas/react'

export default function App() {
  const { user, db } = useHarbor()
  const [showLogin, setShowLogin] = useState(false)
  const [todos, setTodos] = useState([])
  const [newTitle, setNewTitle] = useState('')

  useEffect(() => {
    if (!user) return
    db.from('todos').select().then(setTodos).catch(() => {})
  }, [user])

  async function addTodo(e) {
    e.preventDefault()
    if (!newTitle.trim()) return
    const [todo] = await db.from('todos').insert({ title: newTitle.trim(), completed: false })
    setTodos([...todos, todo])
    setNewTitle('')
  }

  async function toggleTodo(todo) {
    await db.from('todos').update({ completed: !todo.completed }, { id: todo.id })
    setTodos(todos.map(t => t.id === todo.id ? { ...t, completed: !t.completed } : t))
  }

  async function deleteTodo(id) {
    await db.from('todos').delete({ id })
    setTodos(todos.filter(t => t.id !== id))
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Harbor Starter</h1>
        <LoginButton onClick={() => setShowLogin(true)} />
      </header>

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}

      {!user ? (
        <main style={styles.main}>
          <p style={styles.subtitle}>Sign in to get started.</p>
          <p style={styles.hint}>
            This app is wired to your Harbor backend. Sign in above, then use
            {' '}<code>harbor agent</code> to create a <code>todos</code> table
            with <code>title</code> (string) and <code>completed</code> (boolean)
            with RLS enabled.
          </p>
        </main>
      ) : (
        <main style={styles.main}>
          <form onSubmit={addTodo} style={styles.form}>
            <input
              style={styles.input}
              type="text"
              placeholder="What needs to be done?"
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              autoFocus
            />
            <button style={styles.addBtn} type="submit">Add</button>
          </form>

          {todos.length === 0 ? (
            <p style={styles.empty}>No todos yet. Add one above.</p>
          ) : (
            <ul style={styles.list}>
              {todos.map(todo => (
                <li key={todo.id} style={styles.item}>
                  <label style={styles.label}>
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo)}
                      style={styles.checkbox}
                    />
                    <span style={todo.completed ? styles.done : {}}>{todo.title}</span>
                  </label>
                  <button
                    style={styles.deleteBtn}
                    onClick={() => deleteTodo(todo.id)}
                    aria-label="Delete"
                  >
                    &times;
                  </button>
                </li>
              ))}
            </ul>
          )}
        </main>
      )}
    </div>
  )
}

const styles = {
  container: {
    maxWidth: 520,
    margin: '0 auto',
    padding: '24px 16px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  title: { fontSize: 24, fontWeight: 700, margin: 0 },
  main: {},
  subtitle: { fontSize: 18, color: '#333', marginBottom: 8 },
  hint: { color: '#666', fontSize: 14, lineHeight: 1.6 },
  form: { display: 'flex', gap: 8, marginBottom: 24 },
  input: {
    flex: 1,
    padding: '10px 12px',
    border: '1px solid #ddd',
    borderRadius: 8,
    fontSize: 15,
    outline: 'none',
  },
  addBtn: {
    padding: '10px 20px',
    background: '#0070f3',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
    fontSize: 15,
    fontWeight: 500,
  },
  list: { listStyle: 'none', padding: 0, margin: 0 },
  item: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 0',
    borderBottom: '1px solid #f0f0f0',
  },
  label: { display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' },
  checkbox: { width: 18, height: 18, cursor: 'pointer' },
  done: { textDecoration: 'line-through', color: '#aaa' },
  deleteBtn: {
    background: 'none',
    border: 'none',
    color: '#ccc',
    fontSize: 20,
    cursor: 'pointer',
    lineHeight: 1,
    padding: '4px 8px',
  },
  empty: { color: '#999', fontSize: 14, textAlign: 'center', padding: 32 },
}
