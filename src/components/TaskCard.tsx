import type { Task } from '../services/tasks'

interface TaskCardProps {
  task: Task
}

export function TaskCard({ task }: TaskCardProps) {
  return <li className="task-card">
    <div>
      <h2>{task.title}</h2>
      <p className={`priority priority--${task.priority}`}>{task.priority} priority</p>
    </div>
    <span className="task-status">{task.completed ? 'Completed' : 'To do'}</span>
  </li>
}
