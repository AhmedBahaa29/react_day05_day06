import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser } from '../store/authSlice.js'

function LoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { currentUser, error } = useSelector((state) => state.auth)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const redirectPath = location.state?.from || '/'
  const infoMessage = location.state?.message

  useEffect(() => {
    if (currentUser) {
      navigate(redirectPath, { replace: true })
    }
  }, [currentUser, navigate, redirectPath])

  const handleSubmit = (event) => {
    event.preventDefault()
    dispatch(loginUser(formData))
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">Welcome back</p>
        <h1>Login to manage your movies</h1>
        <p className="auth-copy">
          Use your profile to favorite, edit, and delete the movie cards.
        </p>

        {infoMessage && <p className="info-box">{infoMessage}</p>}
        {error && <p className="error-box">{error}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              value={formData.email}
              onChange={(event) =>
                setFormData((currentForm) => ({
                  ...currentForm,
                  email: event.target.value,
                }))
              }
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={formData.password}
              onChange={(event) =>
                setFormData((currentForm) => ({
                  ...currentForm,
                  password: event.target.value,
                }))
              }
              required
            />
          </label>

          <button type="submit" className="primary-button auth-submit">
            Login
          </button>
        </form>

        <p className="auth-switch">
          Don&apos;t have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </section>
  )
}

export default LoginPage
