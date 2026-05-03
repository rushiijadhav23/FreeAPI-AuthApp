import { useState } from 'react'
import { getCurrentUser, loginUser, logoutUser, registerUser } from '../api/authApi'

const initialRegisterForm = {
  email: '',
  username: '',
  password: '',
  role: 'USER',
}

const initialLoginForm = {
  username: '',
  password: '',
}

export function useAuth() {
  const [mode, setMode] = useState('login')
  const [registerForm, setRegisterForm] = useState(initialRegisterForm)
  const [loginForm, setLoginForm] = useState(initialLoginForm)
  const [currentUser, setCurrentUser] = useState(null)
  const [message, setMessage] = useState({ type: '', text: '' })
  const [loadingAction, setLoadingAction] = useState('')

  const isLoading = Boolean(loadingAction)
  const updateMessage = (type, text) => setMessage({ type, text })

  const fetchCurrentUser = async ({ silent = false } = {}) => {
    if (!silent) {
      setLoadingAction('current-user')
    }

    try {
      const data = await getCurrentUser()
      setCurrentUser(data?.data || null)
      if (!silent) {
        updateMessage('success', 'Current user profile loaded.')
      }
    } catch (error) {
      setCurrentUser(null)
      if (!silent) {
        updateMessage('error', error.message)
      }
    } finally {
      if (!silent) {
        setLoadingAction('')
      }
    }
  }

  const onRegister = async (event) => {
    event.preventDefault()
    setLoadingAction('register')

    try {
      await registerUser(registerForm)
      setRegisterForm(initialRegisterForm)
      updateMessage('success', 'Registration successful. You can login now.')
      setMode('login')
    } catch (error) {
      updateMessage('error', error.message)
    } finally {
      setLoadingAction('')
    }
  }

  const onLogin = async (event) => {
    event.preventDefault()
    setLoadingAction('login')

    try {
      await loginUser(loginForm)
      updateMessage('success', 'Login successful.')
      await fetchCurrentUser({ silent: true })
    } catch (error) {
      updateMessage('error', error.message)
    } finally {
      setLoadingAction('')
    }
  }

  const onLogout = async () => {
    setLoadingAction('logout')

    try {
      await logoutUser()
      setCurrentUser(null)
      updateMessage('success', 'Logged out successfully.')
    } catch (error) {
      updateMessage('error', error.message)
    } finally {
      setLoadingAction('')
    }
  }

  return {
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
  }
}
