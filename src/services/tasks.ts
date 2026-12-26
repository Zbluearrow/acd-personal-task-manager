export interface Task {
  id: string
  title: string
  priority: 'high' | 'medium' | 'low'
  completed: boolean
}

function isTask(value: unknown): value is Task {
  if (!value || typeof value !== 'object') return false
  const task = value as Partial<Task>
  return typeof task.id === 'string' && Boolean(task.id.trim())
    && typeof task.title === 'string' && Boolean(task.title.trim())
    && (task.priority === 'high' || task.priority === 'medium' || task.priority === 'low')
    && typeof task.completed === 'boolean'
}

export function parseTasks(data: unknown): Task[] {
  if (!Array.isArray(data) || !data.every(isTask)) {
    throw new Error('Invalid task data')
  }
  if (new Set(data.map(task => task.id)).size !== data.length) {
    throw new Error('Duplicate task ID')
  }
  return data
}

export async function fetchTasks(signal?: AbortSignal): Promise<Task[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/tasks.json`, { signal })
  if (!response.ok) {
    throw new Error(`Could not load tasks (${response.status})`)
  }
  return parseTasks(await response.json())
}
