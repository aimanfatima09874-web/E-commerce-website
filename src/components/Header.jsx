import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export default function Header() {
  const { user, signOut } = useAuth()
  const { totalItems } = useCart()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  return (
    <header className="site-header">
      <Link to="/" className="brand">
        Shop<span>Ease</span>
      </Link>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/portal">{user ? 'Add Product' : 'Login / Signup'}</Link>
        <Link to="/cart" className="cart-link">
          Cart
          {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
        </Link>
        {user && (
          <button className="btn-ghost" onClick={handleSignOut}>
            Sign out
          </button>
        )}
      </nav>
    </header>
  )
}
