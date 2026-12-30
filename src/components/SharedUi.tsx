import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface ChildrenProps {
  children: ReactNode
}

interface PageTitleProps extends ChildrenProps {
  id: string
}

interface ActionLinkProps extends ChildrenProps {
  to: string
}

interface NoticeProps extends ChildrenProps {
  title: string
  role?: 'alert' | 'status'
}

interface RetryNoticeProps {
  message: string | null
  onRetry: () => void
}

export function Eyebrow({ children }: ChildrenProps) {
  return <p className="eyebrow">{children}</p>
}

export function PageTitle({ id, children }: PageTitleProps) {
  return <h1 id={id}>{children}</h1>
}

export function ActionLink({ to, children }: ActionLinkProps) {
  return <Link className="primary-link" to={to}>{children}</Link>
}

export function Feedback({ children }: ChildrenProps) {
  return <p className="success-message" role="status">{children}</p>
}

export function Notice({ title, children, role = 'status' }: NoticeProps) {
  return <div className="notice" role={role}>
    <h2>{title}</h2>
    {children}
  </div>
}

export function RetryNotice({ message, onRetry }: RetryNoticeProps) {
  return <div className="notice" role="alert">
    <p>{message ?? 'Something went wrong.'}</p>
    <button type="button" onClick={onRetry}>Try again</button>
  </div>
}
