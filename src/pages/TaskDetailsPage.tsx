import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Eyebrow, Feedback, Notice, PageTitle, RetryNotice } from '../components/SharedUi'
import { useTaskStore } from '../stores/taskStore'

export function TaskDetailsPage() {
  const { taskId } = useParams()
  const navigate = useNavigate()
  const { tasks, status, error, lastAction, loadTasks, deleteTask } = useTaskStore()

  useEffect(() => {
    if (status === 'idle') void loadTasks()
  }, [loadTasks, status])

  const task = tasks.find(item => item.id === taskId)

  function handleDelete() {
    if (!task || !window.confirm(`Delete “${task.title}”? This cannot be undone in this session.`)) return
    deleteTask(task.id)
    navigate('/tasks')
  }

  if (status === 'idle' || status === 'loading') {
    return <p role="status">Loading task…</p>
  }

  if (status === 'error') {
    return <RetryNotice message={error} onRetry={() => void loadTasks()} />
  }

  if (!task) {
    return <section aria-labelledby="missing-task-heading">
      <Eyebrow>Task not found</Eyebrow>
      <PageTitle id="missing-task-heading">That task does not exist</PageTitle>
      <p>It may have been removed, or the address may be incorrect.</p>
      <Link to="/tasks">Return to tasks</Link>
    </section>
  }

  return <article aria-labelledby="task-heading">
    <Link className="back-link" to="/tasks">← All tasks</Link>
    {lastAction && <Feedback>{lastAction}</Feedback>}
    <Eyebrow>{task.priority} priority</Eyebrow>
    <PageTitle id="task-heading">{task.title}</PageTitle>
    <div className="form-actions">
      <Link className="primary-link" to={`/tasks/${task.id}/edit`}>Edit task</Link>
      <button className="danger-button" type="button" onClick={handleDelete}>Delete task</button>
    </div>
    <dl className="task-details">
      <div>
        <dt>Status</dt>
        <dd>{task.completed ? 'Completed' : 'To do'}</dd>
      </div>
      <div>
        <dt>Task ID</dt>
        <dd>{task.id}</dd>
      </div>
    </dl>
  </article>
}
