import { describe, expect, it } from 'vitest'
import { TaskCard } from './TaskCard'

describe('TaskCard', () => {
  it('creates an accessible task link and status label', () => {
    const element = TaskCard({
      task: { id: 'abc', title: 'Plan coursework', priority: 'high', completed: false },
    })
    const [content, status] = element.props.children
    const [heading, priority] = content.props.children
    const taskLink = heading.props.children

    expect(element.type).toBe('li')
    expect(taskLink.props.to).toBe('/tasks/abc')
    expect(taskLink.props.children).toBe('Plan coursework')
    expect(priority.props.children.join('')).toBe('high priority')
    expect(status.props.children).toBe('To do')
  })
})
