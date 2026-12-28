import type { Task } from './tasks'

export interface TaskFormValues {
  title: string
  priority: string
  completed: boolean
}

export interface TaskFormErrors {
  title?: string
  priority?: string
}

export function validateTaskForm(
  values: TaskFormValues,
  tasks: Task[],
  currentTaskId?: string,
): TaskFormErrors {
  const errors: TaskFormErrors = {}
  const title = values.title.trim()

  if (!title) {
    errors.title = 'Enter a task title.'
  } else if (title.length < 3) {
    errors.title = 'Use at least 3 characters.'
  } else if (title.length > 80) {
    errors.title = 'Keep the title to 80 characters or fewer.'
  } else if (tasks.some(task =>
    task.id !== currentTaskId && task.title.trim().toLowerCase() === title.toLowerCase()
  )) {
    errors.title = 'A task with this title already exists.'
  }

  if (!['high', 'medium', 'low'].includes(values.priority)) {
    errors.priority = 'Choose a priority.'
  }

  return errors
}
