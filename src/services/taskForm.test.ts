import { describe, expect, it } from 'vitest'
import { validateTaskForm } from './taskForm'
import type { Task } from './tasks'

const existingTasks: Task[] = [
  { id: '1', title: 'Plan coursework', priority: 'high', completed: false },
]

describe('task form validation', () => {
  it('requires a title and priority', () => {
    expect(validateTaskForm({ title: '', priority: '', completed: false }, [])).toEqual({
      title: 'Enter a task title.',
      priority: 'Choose a priority.',
    })
  })

  it('enforces the title length rule', () => {
    expect(validateTaskForm({ title: 'Go', priority: 'low', completed: false }, [])).toEqual({
      title: 'Use at least 3 characters.',
    })
  })

  it('prevents duplicate titles but allows the current task to keep its title', () => {
    const values = { title: ' plan coursework ', priority: 'high', completed: false }
    expect(validateTaskForm(values, existingTasks, '2').title).toContain('already exists')
    expect(validateTaskForm(values, existingTasks, '1')).toEqual({})
  })

  it('accepts a valid new task', () => {
    expect(validateTaskForm(
      { title: 'Book library slot', priority: 'medium', completed: false },
      existingTasks,
    )).toEqual({})
  })
})
