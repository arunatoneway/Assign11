import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div className="page">
      <h1>About This App</h1>
      <p>Using this app you can see lists and details of Users.</p>
      <Link className="btn" to="/">Go Home</Link>
    </div>
  )
}
