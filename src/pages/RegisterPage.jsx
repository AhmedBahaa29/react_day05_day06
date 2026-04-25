import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { registerUser } from '../store/authSlice.js'

function RegisterPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { currentUser, error } = useSelector((state) => state.auth)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [validationMessage, setValidationMessage] = useState('')

  useEffect(() => {
    if (currentUser) {
      navigate('/', { replace: true })
    }
  }, [currentUser, navigate])

  const handleSubmit = (event) => {
    event.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      setValidationMessage('Password and confirm password must match.')
      return
    }

    setValidationMessage('')
    dispatch(registerUser(formData))
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">Create account</p>
        <h1>Register and start managing your movie list</h1>
        <p className="auth-copy">
          Once you register, you will be redirected to the landing page.
        </p>

        {validationMessage && <p className="error-box">{validationMessage}</p>}
        {error && <p className="error-box">{error}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Full name
            <input
              type="text"
              value={formData.name}
              onChange={(event) =>
                setFormData((currentForm) => ({
                  ...currentForm,
                  name: event.target.value,
                }))
              }
              required
            />
          </label>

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

          <label>
            Confirm password
            <input
              type="password"
              value={formData.confirmPassword}
              onChange={(event) =>
                setFormData((currentForm) => ({
                  ...currentForm,
                  confirmPassword: event.target.value,
                }))
              }
              required
            />
          </label>

          <button type="submit" className="primary-button auth-submit">
            Register
          </button>
        </form>

        <p className="auth-switch">
          Already registered? <Link to="/login">Login here</Link>
        </p>
      </div>
    </section>
  )
}

export default RegisterPage
