import { NavLink, Outlet } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../store/authSlice.js'

function Layout() {
  const dispatch = useDispatch()
  const { currentUser } = useSelector((state) => state.auth)

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink to="/" className="brand">
          MovieShelf
        </NavLink>

        <nav className="nav-links">
          <NavLink to="/" className="nav-link">
            Home
          </NavLink>

          {currentUser && (
            <NavLink to="/favorites" className="nav-link">
              Favorites
            </NavLink>
          )}
        </nav>

        <div className="auth-actions">
          {currentUser ? (
            <>
              <span className="welcome-text">Hi, {currentUser.name}</span>
              <button
                type="button"
                className="ghost-button"
                onClick={() => dispatch(logout())}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="ghost-button link-button">
                Login
              </NavLink>
              <NavLink to="/register" className="primary-button link-button">
                Register
              </NavLink>
            </>
          )}
        </div>
      </header>

      <main className="page-content">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
