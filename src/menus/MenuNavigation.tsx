import { Link } from "react-router-dom";



export default function MenuNavigation() {
  return (
    <nav>
        <ul>
            <li><Link to={"/authentication/login"}>Login</Link></li>
            <li></li>
        </ul>
        <ul>
            <li></li>
            <li></li>
        </ul>

    </nav>

  )
}
