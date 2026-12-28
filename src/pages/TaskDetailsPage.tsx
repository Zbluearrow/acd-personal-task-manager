import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTaskStore } from '../stores/taskStore'

export function TaskDetailsPage() {
  const { taskId } = useParams()
  const { tasks, status, error, loadTasks } = useTaskStore()

  useEffect(() => {
    if (status === 'idle') void loadTasks()
  }, [loadTasks, status])

  const task = tasks.find(item => item.id === taskId)

  if (status === 'idle' || status === 'loading') {
    return <p role="status">Loading task…</p>
  }

  if (status === 'error') {
    return <div className="notice" role="alert">
      <p>{error}</p>
      <button type="button" onClick={() => void loadTasks()}>Try again</button>
    </div>
  }

  if (!task) {
    return <section aria-labelledby="missing-task-heading">
      <p className="eyebrow">Task not found</p>
      <h1 id="missing-task-heading">That task does not exist</h1>
      <p>It may have been removed, or the address may be incorrect.</p>
      <Link to="/tasks">Return to tasks</Link>
    </section>
  }

  return <article aria-labelledby="task-heading">
    <Link className="back-link" to="/tasks">← All tasks</Link>
    <p className="eyebrow">{task.priority} priority</p>
    <h1 id="task-heading">{task.title}</h1>
    <Link className="primary-link" to={`/tasks/${task.id}/edit`}>Edit task</Link>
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
