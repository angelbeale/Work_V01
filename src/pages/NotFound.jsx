import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <header className="page-head">
      <h1>404</h1>
      <p><Link to="/">Nothing here. Back to the work →</Link></p>
    </header>
  )
}
