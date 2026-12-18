import { MY_FAVORITE_BOOK } from "../queries"
import { useQuery } from '@apollo/client/react'
import BookTable from "./BookTable"

const Recommend = ({ show, favoriteGenre }) => {
  const { loading, data, error } = useQuery(MY_FAVORITE_BOOK, {
    variables: { genre: favoriteGenre },
    skip: !favoriteGenre,
  });

  if (!show) return null

  if (loading || !data) {
    return <div>loading...</div>
  }

  if (error) {
    return <div>Error: {error.message}</div>
  }

  const books = data.allBooks

  return (
    <div>
      <h2>recommendations</h2>
      <p>books in your favorite genre {favoriteGenre}</p>
      <BookTable books={books} />
    </div>
  )
}

export default Recommend