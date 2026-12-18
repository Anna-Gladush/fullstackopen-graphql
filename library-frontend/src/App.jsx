import { useState } from 'react'
import { useApolloClient } from '@apollo/client/react'
import { useQuery } from '@apollo/client/react'
import { ME } from "./queries"

import Authors from './components/Authors'
import Books from './components/Books'
import NewBook from './components/NewBook'
import LoginForm from './components/LoginForm'
import Recommend from './components/Recommend'

const App = () => {
  const [page, setPage] = useState('authors')
  const [token, setToken] = useState(localStorage.getItem('biblioteka-token'))
  const client = useApolloClient()

  const { data, refetch } = useQuery(ME)
  const user = data?.me

  const onLogout = async () => {
    setToken(null)
    await refetch()
    localStorage.clear()
    client.resetStore()
    setPage('authors')
  }

  return (
    <div>
      <div>
        <button onClick={() => setPage('authors')}>authors</button>
        <button onClick={() => setPage('books')}>books</button>
        {!token && <button onClick={() => setPage('login')}>login</button>}
        {token &&
          <>
            <button onClick={() => setPage('add')}>add book</button>
            <button onClick={() => setPage('recommend')}>recommend</button>
            <button onClick={onLogout}>logout</button>
          </>
        }
      </div>

      <Authors show={page === 'authors'} token={token} />

      <Books show={page === 'books'} />

      <NewBook show={page === 'add'} />

      {!token && <LoginForm show={page === 'login'} setToken={setToken} setPage={setPage} refetch={refetch} />}

      <Recommend show={page === 'recommend'} favoriteGenre={user?.favoriteGenre} />

    </div>
  )
}

export default App
