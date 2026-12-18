import { ALL_BOOKS } from "../queries"
import { useQuery } from '@apollo/client/react'
import { useState } from "react"
const Books = (props) => {
  const result = useQuery(ALL_BOOKS)
  const [filter, setFilter] = useState('all')

  if (!props.show) {
    return null
  }

  if (result.loading) {
    return <div>loading...</div>
  }

  const books = result.data.allBooks
  const genres = [...new Set(books.map(b => b.genres).flat())]

  const booksShow = filter === 'all' ? books : books.filter(b => b.genres.includes(filter))
  return (
    <div>
      <h2>books</h2>

      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {booksShow.map((b) => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>{b.author.name}</td>
              <td>{b.published}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        {genres.map(genre => {
          return <button key={genre} onClick={() => setFilter(genre)}>{genre}</button>
        })}
        <button onClick={() => setFilter('all')}>all</button>
      </div>
    </div>
  )
}

export default Books
