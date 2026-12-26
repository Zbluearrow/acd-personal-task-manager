import { create } from 'zustand'
import { fetchTasks, type Task } from '../services/tasks'

type LoadStatus = 'idle' | 'loading' | 'ready' | 'error'

interface TaskState {
  tasks: Task[]
  status: LoadStatus
  error: string | null
  loadTasks: () => Promise<void>
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  status: 'idle',
  error: null,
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
}))
