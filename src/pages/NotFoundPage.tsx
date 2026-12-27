import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return <section aria-labelledby="not-found-heading">
    <p className="eyebrow">404 error</p>
    <h1 id="not-found-heading">Page not found</h1>
    <p>The address may be incorrect, or the page may have moved.</p>
    <Link to="/">Return home</Link>
  </section>
}
