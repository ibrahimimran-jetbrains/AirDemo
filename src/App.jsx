import { useEffect, useState } from 'react'
import './todo.css'

const STORAGE_KEY = 'little-list-tasks'

function readTasks() {
  try {
    const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(tasks) ? tasks : []
  } catch {
    return []
  }
}

function App() {
  const [tasks, setTasks] = useState(readTasks)
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // The list remains usable for this session if storage is unavailable.
    }
  }, [tasks])

  function addTask(event) {
    event.preventDefault()
    const title = input.trim()
    if (!title) return
    setTasks((current) => [...current, { id: crypto.randomUUID(), title, done: false }])
    setInput('')
  }

  const remaining = tasks.filter((task) => !task.done).length
  const completed = tasks.length - remaining
  const visibleTasks = tasks.filter((task) => filter === 'All' || (filter === 'Active' ? !task.done : task.done))
  const date = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())

  return (
    <main className="app">
      <div className="page-shell">
        <header className="topbar">
          <a className="brand" href="#top" aria-label="Little list home"><span className="brand-icon">✓</span> little list<span className="brand-dot">.</span></a>
          <span className="topbar-note">A LITTLE SPACE TO GET THINGS DONE</span>
        </header>
        <section className="workspace" id="top" aria-labelledby="page-title">
          <div className="heading-row">
            <div>
              <p className="eyebrow"><span className="sun">✳</span> YOUR SPACE TO FOCUS</p>
              <h1 id="page-title">A little progress<br /><em>every day.</em></h1>
              <p className="intro">A clear mind starts with a simple list. What’s on yours?</p>
            </div>
            <div className="heading-doodle" aria-hidden="true">✳</div>
          </div>
          <div className="list-card">
            <div className="card-heading">
              <div><p className="date">{date}</p><h2>Things to do <span>✷</span></h2></div>
              <div className="count-badge">{remaining} {remaining === 1 ? 'task' : 'tasks'} left</div>
            </div>
            <form className="add-form" onSubmit={addTask}>
              <span className="input-plus" aria-hidden="true">+</span>
              <input aria-label="New task" placeholder="Add something to your list..." value={input} onChange={(event) => setInput(event.target.value)} />
              <button type="submit">Add task <span aria-hidden="true">↗</span></button>
            </form>
            <div className="list-toolbar">
              <div className="filters" aria-label="Filter tasks">
                {['All', 'Active', 'Completed'].map((option) => <button key={option} type="button" className={filter === option ? 'selected' : ''} aria-pressed={filter === option} onClick={() => setFilter(option)}>{option}</button>)}
              </div>
              <span className="task-total">{tasks.length} TOTAL</span>
            </div>
            {visibleTasks.length ? (
              <ul className="task-list">
                {visibleTasks.map((task) => (
                  <li className={task.done ? 'task done' : 'task'} key={task.id}>
                    <label><input type="checkbox" checked={task.done} onChange={() => setTasks((current) => current.map((item) => item.id === task.id ? { ...item, done: !item.done } : item))} /><span className="checkmark" aria-hidden="true">✓</span><span className="task-title">{task.title}</span></label>
                    <button className="delete-button" type="button" aria-label={`Delete ${task.title}`} onClick={() => setTasks((current) => current.filter((item) => item.id !== task.id))}>×</button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="empty-state"><span aria-hidden="true">✿</span><p>{tasks.length === 0 ? 'A fresh start looks good on you.' : 'Nothing here just yet.'}</p><small>{tasks.length === 0 ? 'Add your first task above and make a little progress.' : 'Try another filter or add something new.'}</small></div>
            )}
            <div className="card-footer"><span><span className="footer-sparkle">✦</span> One thing at a time, you’ve got this.</span><button type="button" disabled={!completed} onClick={() => setTasks((current) => current.filter((task) => !task.done))}>Clear completed</button></div>
          </div>
          <p className="bottom-note">MADE FOR THE LITTLE WINS <span>✳</span></p>
        </section>
      </div>
    </main>
  )
}

export default App
