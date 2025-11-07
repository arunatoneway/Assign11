import { Link } from 'react-router-dom'

const users = [
  { id: 1, name: 'Manavalan', email: 'Manavalannsuns@gmail.com' },
  { id: 2, name: 'Deshemulam Dhamu', email: 'Deshemulam@gmail.com' },
  { id: 3, name: 'Tintumon', email: 'Tintumon@gmail.com' },
  { id: 4, name: 'Mickle Aliyas jackson Aliyas Vikram Aliyas', email: 'dmvikram@gmail.com' },
]

export default function Users() {
  return (
    <div className="page">
      <h1>Users</h1>
      <div style={{justifyItems:"center"}}>
        <ul className="user-list">
        {users.map(user => (
          <div style={{padding:"20px", margin:"20px", borderRadius:"40px", maxWidth:"400px",border:"solid #007bff", paddingInline:"30px"}}>
            <li key={user.id}>
            <Link to={`/users/${user.id}`}>
              {user.name}
            </Link>
          </li>
          </div>
        ))}
      </ul>
      </div>
    </div>
  )
}

