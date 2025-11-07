import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="page">
      <h1>Welcome to the CRM System app</h1>
      <p>with this app you can see list and details of Users.</p>
      <div>
        <Link className="btn" to="/about">About</Link>
        <Link className="btn" to="/users">Users</Link>
      </div>
    </div>
  )
}
