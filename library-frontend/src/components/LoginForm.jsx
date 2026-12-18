import { useState } from 'react'
import { useMutation } from '@apollo/client/react'
import { LOGIN } from '../queries'

const LoginForm = ({ setToken, show, setPage, refetch }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  const [login] = useMutation(LOGIN, {
    onCompleted: async (data) => {
      const token = data.login.value
      localStorage.setItem('biblioteka-token', token)
      setToken(token)
      await refetch()
      setPage('authors')
    },
    onError: () => setError('login failed')
  })

  const submit = (event) => {
    event.preventDefault()
    login({ variables: { username, password } })
  }

  if (!show) return null
  return (
    <div>
      <form onSubmit={submit}>
        <label>
          username <input
            value={username}
            onChange={({ target }) => setUsername(target.value)}
          />
        </label>
        <label>
          password <input
            type='password'
            value={password}
            onChange={({ target }) => setPassword(target.value)}
          />
        </label>
        <button type='submit'>login</button>
      </form>
      {error && <p>{error}</p>}
    </div>
  )
}

export default LoginForm