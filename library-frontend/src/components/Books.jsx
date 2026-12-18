import { FILTERED_BOOK_LIST, GENRES } from "../queries"
import { useQuery } from '@apollo/client/react'
import { useState } from "react"
import BookTable from "./BookTable"

const Books = (props) => {
  const [filter, setFilter] = useState('all')
  const { data, loading, error, refetch } = useQuery(FILTERED_BOOK_LIST, {
    variables: { genre: filter === 'all' ? undefined : filter }
  })
  const { data: genresData } = useQuery(GENRES)

  if (!props.show) {
    return null
  }

  if (loading || !data) {
    return <div>loading...</div>
  }

  if (error) {
    return <div>Error: {error.message}</div>
  }

  const genres = [...new Set(genresData.allBooks.flatMap(b => b.genres))]

  const booksShow = data.allBooks

  const chooseBooksByGenre = (gen) => {
    setFilter(gen)
    refetch({ genre: gen === 'all' ? undefined : gen })
  }

  return (
    <div>
      <h2>books</h2>
      {filter === 'all' ? null : <p>in genre {filter}</p>}
      <BookTable books={booksShow} />
      <div>
        {genres.map(genre => {
          return <button key={genre} onClick={() => chooseBooksByGenre(genre)}>{genre}</button>
        })}
        <button onClick={() => setFilter('all')}>all genres</button>
      </div>
    </div>
  )
}

export default Books
