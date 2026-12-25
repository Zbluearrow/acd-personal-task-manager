import { expect, it } from 'vitest'
import tasks from '../../public/data/tasks.json'
import { parseTasks } from './tasks'

it('ships at least ten valid tasks with unique IDs', () => {
  expect(parseTasks(tasks).length).toBeGreaterThanOrEqual(10)
})

it('accepts an empty list', () => {
  expect(parseTasks([])).toEqual([])
})

it('rejects duplicates before an edit can affect multiple tasks', () => {
  expect(() => parseTasks([tasks[0], tasks[0]])).toThrow('Duplicate')
})

it('rejects string values for completion', () => {
  expect(() => parseTasks([{ ...tasks[0], completed: 'false' }])).toThrow('Invalid')
})
