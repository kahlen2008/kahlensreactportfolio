import { Link, useLocation } from 'react-router-dom'
import usePageTitle from '../usePageTitle.js'

// Catch-all route (path="*") for any URL that doesn't match a page
export default function NotFound() {
  usePageTitle('Page not found')
  const { pathname } = useLocation()

  return (
    <section className="section reveal not-found">
      <span className="kicker">Error 404</span>
      <h1>Page not found</h1>
      <p>
        Nothing lives at <code>{pathname}</code>. Try one of the pages in the menu above.
      </p>
      <Link to="/" className="btn btn-dark">
        <i className="fas fa-arrow-left" aria-hidden="true"></i> Back to Home
      </Link>
    </section>
  )
}
