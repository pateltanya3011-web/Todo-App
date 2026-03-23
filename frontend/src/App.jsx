import { useState } from 'react'
import { addTask, fetchTasks } from './api/tasks'
import './App.css'

export default function App() {
  const [input, setInput] = useState('')
  const [tasks, setTasks] = useState([])
  const [adding, setAdding] = useState(false)
  const [fetching, setFetching] = useState(false)
  const [addMsg, setAddMsg] = useState('')
  const [error, setError] = useState('')

  async function handleAdd(e) {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return

    setAdding(true)
    setAddMsg('')
    setError('')
    try {
      await addTask(trimmed)
      setInput('')
      setAddMsg('Task added successfully!')
      setTimeout(() => setAddMsg(''), 2500)
    } catch (err) {
      setError(err.message)
    } finally {
      setAdding(false)
    }
  }

  async function handleShow() {
    setFetching(true)
    setError('')
    try {
      const data = await fetchTasks()
      setTasks(data.tasks || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setFetching(false)
    }
  }

  return (
    <div className="container">
      <h1 className="title">Task Manager</h1>

      {/* Add Task */}
      <form className="add-form" onSubmit={handleAdd}>
        <input
          className="text-input"
          type="text"
          placeholder="Enter a task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={adding}
          autoFocus
        />
        <button className="btn btn-add" type="submit" disabled={adding || !input.trim()}>
          {adding ? 'Adding...' : 'Add Task'}
        </button>
      </form>

      {addMsg && <p className="msg-success">{addMsg}</p>}
      {error && <p className="msg-error">{error}</p>}

      {/* Show Tasks */}
      <button className="btn btn-show" onClick={handleShow} disabled={fetching}>
        {fetching ? 'Loading...' : 'Show Tasks'}
      </button>

      {/* Task List */}
      {tasks.length > 0 && (
        <ul className="task-list">
          {tasks.map((t, i) => (
            <li key={t._id || i} className="task-item">
              <span className="task-num">{i + 1}.</span>
              {t.task}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
