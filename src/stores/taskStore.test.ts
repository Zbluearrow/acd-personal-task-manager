import { beforeEach, describe, expect, it } from 'vitest'
import { useTaskStore } from './taskStore'
import type { Task } from '../services/tasks'

const firstTask: Task = {
  id: 'first',
  title: 'Plan coursework',
  priority: 'high',
  completed: false,
}

describe('task store CRUD flow', () => {
  beforeEach(() => {
    useTaskStore.setState({
      tasks: [firstTask],
      status: 'ready',
      error: null,
      lastAction: null,
    })
  })

  it('adds a task and reports immediate feedback', () => {
    useTaskStore.getState().addTask({
      id: 'second',
      title: 'Book library slot',
      priority: 'medium',
      completed: false,
    })

    expect(useTaskStore.getState().tasks.map(task => task.id)).toEqual(['first', 'second'])
    expect(useTaskStore.getState().lastAction).toContain('Task created')
  })

  it('updates and deletes the same task in memory', () => {
    useTaskStore.getState().updateTask('first', {
      title: 'Plan coursework',
      priority: 'high',
      completed: true,
    })
    expect(useTaskStore.getState().tasks[0]?.completed).toBe(true)

    useTaskStore.getState().deleteTask('first')
    expect(useTaskStore.getState().tasks).toEqual([])
    expect(useTaskStore.getState().lastAction).toContain('Task deleted')
  })
})
