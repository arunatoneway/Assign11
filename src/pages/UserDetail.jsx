import { useParams, Link } from 'react-router-dom'

const users = [
  { id: 1, name: 'Manavalan', email: 'Manavalannsuns@gmail.com' },
  { id: 2, name: 'Deshemulam Dhamu', email: 'Deshemulam@gmail.com' },
  { id: 3, name: 'Tintumon', email: 'Tintumon@gmail.com' },
  { id: 4, name: 'Mickle Aliyas jackson Aliyas Vikram Aliyas', email: 'dmvikram@gmail.com' },
  
]

export default function UserDetail() {
  const { id } = useParams()
  const user = users.find(u => u.id === parseInt(id))

  if (!user) return <h2>User not found</h2>

  return (
    <div className="page">
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <Link className="btn" to="/users">Go Back</Link>
    </div>
  )
}
