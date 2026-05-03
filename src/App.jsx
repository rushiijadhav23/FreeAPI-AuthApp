import './App.css'
import { useAuth } from './hooks/useAuth'

function App() {
  const {
    mode,
    setMode,
    registerForm,
    setRegisterForm,
    loginForm,
    setLoginForm,
    currentUser,
    message,
    loadingAction,
    isLoading,
    onRegister,
    onLogin,
    onLogout,
    fetchCurrentUser,
  } = useAuth()

  return (
    <main className="auth-app">
      <section className="auth-card">
        <h1>FreeAPI Authentication App</h1>
        <p className="subtitle">Register, login, view profile, and logout using session cookies.</p>

        <div className="mode-toggle">
          <button
            type="button"
            className={mode === 'login' ? 'active' : ''}
            onClick={() => setMode('login')}
            disabled={isLoading}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === 'register' ? 'active' : ''}
            onClick={() => setMode('register')}
            disabled={isLoading}
          >
            Register
          </button>
        </div>

        {message.text ? <p className={`message ${message.type}`}>{message.text}</p> : null}

        {mode === 'register' ? (
          <form className="auth-form" onSubmit={onRegister}>
            <label>
              Email
              <input
                type="email"
                value={registerForm.email}
                onChange={(event) =>
                  setRegisterForm((prev) => ({ ...prev, email: event.target.value }))
                }
                required
              />
            </label>
            <label>
              Username
              <input
                type="text"
                value={registerForm.username}
                onChange={(event) =>
                  setRegisterForm((prev) => ({ ...prev, username: event.target.value }))
                }
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                value={registerForm.password}
                onChange={(event) =>
                  setRegisterForm((prev) => ({ ...prev, password: event.target.value }))
                }
                required
              />
            </label>
            <label>
              Role
              <select
                value={registerForm.role}
                onChange={(event) =>
                  setRegisterForm((prev) => ({ ...prev, role: event.target.value }))
                }
              >
                <option value="USER">USER</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </label>
            <button type="submit" disabled={isLoading}>
              {loadingAction === 'register' ? 'Registering...' : 'Create Account'}
            </button>
          </form>
        ) : (
          <form className="auth-form" onSubmit={onLogin}>
            <label>
              Username
              <input
                type="text"
                value={loginForm.username}
                onChange={(event) =>
                  setLoginForm((prev) => ({ ...prev, username: event.target.value }))
                }
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                value={loginForm.password}
                onChange={(event) =>
                  setLoginForm((prev) => ({ ...prev, password: event.target.value }))
                }
                required
              />
            </label>
            <button type="submit" disabled={isLoading}>
              {loadingAction === 'login' ? 'Logging in...' : 'Login'}
            </button>
          </form>
        )}

        <div className="actions">
          <button
            type="button"
            onClick={() => fetchCurrentUser()}
            disabled={isLoading}
            className="outline"
          >
            {loadingAction === 'current-user' ? 'Loading profile...' : 'Get Current User'}
          </button>
          <button type="button" onClick={onLogout} disabled={isLoading || !currentUser}>
            {loadingAction === 'logout' ? 'Logging out...' : 'Logout'}
          </button>
        </div>
      </section>

      <section className="profile-card">
        <h2>Current User Details</h2>
        {currentUser ? (
          <div className="profile-details">
            <p>
              <strong>ID:</strong> {currentUser._id}
            </p>
            <p>
              <strong>Username:</strong> {currentUser.username}
            </p>
            <p>
              <strong>Email:</strong> {currentUser.email}
            </p>
            <p>
              <strong>Role:</strong> {currentUser.role}
            </p>
          </div>
        ) : (
          <p className="empty-state">No active session user found. Login and fetch profile.</p>
        )}
      </section>
    </main>
  )
}

export default App
