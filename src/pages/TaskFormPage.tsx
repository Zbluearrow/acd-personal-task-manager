import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Notice, RetryNotice } from '../components/SharedUi'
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
    return <RetryNotice message={error} onRetry={() => void loadTasks()} />
  }

  const task = taskId ? tasks.find(item => item.id === taskId) : undefined

  if (taskId && !task) {
    return <Notice title="This task cannot be edited">
      <p>It may have been removed, or the address may be incorrect.</p>
      <Link to="/tasks">Return to tasks</Link>
    </Notice>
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
