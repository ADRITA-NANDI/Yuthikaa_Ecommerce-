import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { count } = useCart()

  const linkClass = ({ isActive }) =>
    `transition hover:text-pink-300 ${isActive ? 'text-pink-300' : 'text-white/80'}`

  return (
    <header className="sticky top-0 z-50 glass">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="text-2xl font-bold tracking-wide gradient-text font-[Georgia]">
          Yuthikaa
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/shop" className={linkClass}>
            Shop
          </NavLink>
          <NavLink to="/cart" className={linkClass}>
            Cart
            <span className="ml-2 rounded-full bg-pink-600 px-2 py-0.5 text-xs text-white">
              {count}
            </span>
          </NavLink>
        </div>
      </nav>
    </header>
  )
}