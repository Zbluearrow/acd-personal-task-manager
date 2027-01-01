import { useEffect, useState } from 'react'
import { ActionLink, Eyebrow, Feedback, Notice, PageTitle, RetryNotice } from '../components/SharedUi'
import { useTaskStore } from '../stores/taskStore'
import { TaskCard } from '../components/TaskCard'

export function TasksPage() {
  const [query, setQuery] = useState('')
  const { tasks, status, error, lastAction, loadTasks } = useTaskStore()

  useEffect(() => {
    if (status === 'idle') void loadTasks()
  }, [loadTasks, status])

  const normalisedQuery = query.trim().toLowerCase()
  const visibleTasks = tasks.filter(task => task.title.toLowerCase().includes(normalisedQuery))

  return <section aria-labelledby="tasks-heading" aria-busy={status === 'loading'}>
    <Eyebrow>Your list</Eyebrow>
    <div className="page-heading">
      <PageTitle id="tasks-heading">Tasks</PageTitle>
      {status === 'ready' && <ActionLink to="/tasks/new">New task</ActionLink>}
    </div>

    {lastAction && <Feedback>{lastAction}</Feedback>}

    {status === 'loading' && <p id="tasks-status" role="status">Loading tasks…</p>}

    {status === 'error' && <RetryNotice message={error} onRetry={() => void loadTasks()} />}

    {status === 'ready' && tasks.length === 0 && <Notice title="No tasks yet">
      <p>Create your first task to start the list.</p>
    </Notice>}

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
        : <Notice title="No matching tasks">
          <p>Try a different search term.</p>
        </Notice>}
    </>}
  </section>
}
