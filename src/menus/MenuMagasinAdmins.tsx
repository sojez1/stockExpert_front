
import { NavLink, Outlet } from 'react-router-dom'

export default function MenuMagasinAdmins() {
  return (
    <div>
        <nav>
            <ul>
                <li>
                    <NavLink to="login">Login</NavLink>
                </li>
                <li>
                    <NavLink to="newUser">Ajouter un utilisateur</NavLink>
                </li>
            </ul>
        </nav>
        <main>
            <Outlet/>
        </main>

    </div>
    
  )
}
