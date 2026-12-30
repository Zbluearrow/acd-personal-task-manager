import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Eyebrow, PageTitle } from './SharedUi'
import { validateTaskForm, type TaskFormValues } from '../services/taskForm'
import type { Task } from '../services/tasks'

interface TaskFormProps {
  heading: string
  submitLabel: string
  initialValues: TaskFormValues
  tasks: Task[]
  currentTaskId?: string
  onSubmit: (values: TaskFormValues) => void
}

export function TaskForm({
  heading,
  submitLabel,
  initialValues,
  tasks,
  currentTaskId,
  onSubmit,
}: TaskFormProps) {
  const [values, setValues] = useState(initialValues)
  const [titleTouched, setTitleTouched] = useState(false)
  const [priorityTouched, setPriorityTouched] = useState(false)
  const errors = validateTaskForm(values, tasks, currentTaskId)
  const isValid = Object.keys(errors).length === 0

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setTitleTouched(true)
    setPriorityTouched(true)
    if (!isValid) return
    onSubmit({ ...values, title: values.title.trim() })
  }

  return <section className="form-panel" aria-labelledby="task-form-heading">
    <Eyebrow>{currentTaskId ? 'Update task' : 'New task'}</Eyebrow>
    <PageTitle id="task-form-heading">{heading}</PageTitle>

    <form onSubmit={handleSubmit} noValidate>
      <label className="form-field">
        <span>Task title</span>
        <input
          type="text"
          value={values.title}
          maxLength={81}
          onBlur={() => setTitleTouched(true)}
          onChange={event => setValues(current => ({ ...current, title: event.target.value }))}
          aria-invalid={titleTouched && Boolean(errors.title)}
          aria-describedby={titleTouched && errors.title ? 'task-title-error' : 'task-title-help'}
        />
      </label>
      <p className="field-help" id="task-title-help">Use 3–80 characters and a title not already in the list.</p>
      {titleTouched && errors.title &&
        <p className="field-error" id="task-title-error">{errors.title}</p>}

      <label className="form-field">
        <span>Priority</span>
        <select
          value={values.priority}
          onBlur={() => setPriorityTouched(true)}
          onChange={event => setValues(current => ({ ...current, priority: event.target.value }))}
          aria-invalid={priorityTouched && Boolean(errors.priority)}
          aria-describedby={priorityTouched && errors.priority ? 'task-priority-error' : undefined}
        >
          <option value="">Choose a priority</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </label>
      {priorityTouched && errors.priority &&
        <p className="field-error" id="task-priority-error">{errors.priority}</p>}

      <label className="checkbox-field">
        <input
          type="checkbox"
          checked={values.completed}
          onChange={event => setValues(current => ({ ...current, completed: event.target.checked }))}
        />
        <span>Mark as completed</span>
      </label>

      <div className="form-actions">
        <button className="primary-button" type="submit" disabled={!isValid}>{submitLabel}</button>
        <Link to={currentTaskId ? `/tasks/${currentTaskId}` : '/tasks'}>Cancel</Link>
      </div>
    </form>
  </section>
}
