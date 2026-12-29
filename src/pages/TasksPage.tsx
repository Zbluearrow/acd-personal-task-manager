import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { TaskCard } from '../components/TaskCard'
import { useTaskStore } from '../stores/taskStore'

export function TasksPage() {
  const [query, setQuery] = useState('')
  const { tasks, status, error, lastAction, loadTasks } = useTaskStore()

  useEffect(() => {
    if (status === 'idle') void loadTasks()
  }, [loadTasks, status])

  const normalisedQuery = query.trim().toLowerCase()
  const visibleTasks = tasks.filter(task => task.title.toLowerCase().includes(normalisedQuery))

  return <section aria-labelledby="tasks-heading">
    <p className="eyebrow">Your list</p>
    <div className="page-heading">
      <h1 id="tasks-heading">Tasks</h1>
      {status === 'ready' && <Link className="primary-link" to="/tasks/new">New task</Link>}
    </div>

    {lastAction && <p className="success-message" role="status">{lastAction}</p>}

    {status === 'loading' && <p role="status">Loading tasks…</p>}

    {status === 'error' && <div className="notice" role="alert">
      <p>{error}</p>
      <button type="button" onClick={() => void loadTasks()}>Try again</button>
    </div>}

    {status === 'ready' && tasks.length === 0 && <div className="notice">
      <h2>No tasks yet</h2>
      <p>Create your first task to start the list.</p>
    </div>}

    {status === 'ready' && tasks.length > 0 && <>
      <label className="search-field">
        <span>Search tasks</span>
        <input
          type="search"
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder="For example, library"
        />
      </label>
      <p className="result-count" aria-live="polite">
        {visibleTasks.length} {visibleTasks.length === 1 ? 'task' : 'tasks'} shown
      </p>
      {visibleTasks.length > 0
        ? <ul className="task-list">{visibleTasks.map(task => <TaskCard key={task.id} task={task} />)}</ul>
        : <div className="notice">
          <h2>No matching tasks</h2>
          <p>Try a different search term.</p>
        </div>}
    </>}
  </section>
}
