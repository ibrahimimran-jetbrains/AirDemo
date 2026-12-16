import { Link } from 'react-router'

export function NotFound() {
  return (
    <section>
      <h2>Page not found</h2>
      <p>
        <Link to="/">Back to home</Link>
      </p>
    </section>
  )
}
