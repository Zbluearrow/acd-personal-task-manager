import { create } from 'zustand'
import { fetchTasks, type Task } from '../services/tasks'

type LoadStatus = 'idle' | 'loading' | 'ready' | 'error'
type TaskChanges = Pick<Task, 'title' | 'priority' | 'completed'>

interface TaskState {
  tasks: Task[]
  status: LoadStatus
  error: string | null
  lastAction: string | null
  loadTasks: () => Promise<void>
  addTask: (task: Task) => void
  updateTask: (id: string, changes: TaskChanges) => void
  deleteTask: (id: string) => void
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  status: 'idle',
  error: null,
  lastAction: null,
  loadTasks: async () => {
    set({ status: 'loading', error: null })
    try {
      const tasks = await fetchTasks()
      set({ tasks, status: 'ready' })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not load tasks'
      set({ status: 'error', error: message })
    }
  },
  addTask: task => set(state => ({
    tasks: [...state.tasks, task],
    lastAction: 'Task created. It is available immediately in this session.',
  })),
  updateTask: (id, changes) => set(state => ({
    tasks: state.tasks.map(task => task.id === id ? { ...task, ...changes } : task),
    lastAction: 'Task updated. The changes are visible immediately in this session.',
  })),
  deleteTask: id => set(state => ({
    tasks: state.tasks.filter(task => task.id !== id),
    lastAction: 'Task deleted. The removal is visible immediately in this session.',
  })),
}))
