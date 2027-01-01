import { Link } from 'react-router-dom'
import Page from './Page'

function NotFound() {
  return (
    <Page className="text-center">
      <h1 className="text-4xl mb-4">Page not found</h1>
      <Link to="/" className="btn btn-primary">
        Back to home
      </Link>
    </Page>
  )
}

export default NotFound
