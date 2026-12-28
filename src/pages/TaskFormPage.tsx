import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { TaskForm } from '../components/TaskForm'
import type { TaskFormValues } from '../services/taskForm'
import type { Task } from '../services/tasks'
import { useTaskStore } from '../stores/taskStore'

export function TaskFormPage() {
  const { taskId } = useParams()
  const navigate = useNavigate()
  const { tasks, status, error, loadTasks, addTask, updateTask } = useTaskStore()

  useEffect(() => {
    if (status === 'idle') void loadTasks()
  }, [loadTasks, status])

  if (status === 'idle' || status === 'loading') {
    return <p role="status">Loading task form…</p>
  }

  if (status === 'error') {
    return <div className="notice" role="alert">
      <p>{error}</p>
      <button type="button" onClick={() => void loadTasks()}>Try again</button>
    </div>
  }

  const task = taskId ? tasks.find(item => item.id === taskId) : undefined

  if (taskId && !task) {
    return <section aria-labelledby="missing-edit-heading">
      <p className="eyebrow">Task not found</p>
      <h1 id="missing-edit-heading">This task cannot be edited</h1>
      <p>It may have been removed, or the address may be incorrect.</p>
      <Link to="/tasks">Return to tasks</Link>
    </section>
  }

  const initialValues: TaskFormValues = task
    ? { title: task.title, priority: task.priority, completed: task.completed }
    : { title: '', priority: '', completed: false }

  function saveTask(values: TaskFormValues) {
    const taskValues = {
      title: values.title,
      priority: values.priority as Task['priority'],
      completed: values.completed,
    }

    if (taskId) {
      updateTask(taskId, taskValues)
      navigate(`/tasks/${taskId}`)
      return
    }

    const id = crypto.randomUUID()
    addTask({ id, ...taskValues })
    navigate(`/tasks/${id}`)
  }

  return <TaskForm
    heading={task ? 'Edit task' : 'Create a task'}
    submitLabel={task ? 'Save changes' : 'Create task'}
    initialValues={initialValues}
    tasks={tasks}
    currentTaskId={taskId}
    onSubmit={saveTask}
  />
}
