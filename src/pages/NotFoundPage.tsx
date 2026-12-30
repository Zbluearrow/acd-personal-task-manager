import { Link } from 'react-router-dom'
import { Eyebrow, PageTitle } from '../components/SharedUi'

export function NotFoundPage() {
  return <section aria-labelledby="not-found-heading">
    <Eyebrow>404 error</Eyebrow>
    <PageTitle id="not-found-heading">Page not found</PageTitle>
    <p>The address may be incorrect, or the page may have moved.</p>
    <Link to="/">Return home</Link>
  </section>
}