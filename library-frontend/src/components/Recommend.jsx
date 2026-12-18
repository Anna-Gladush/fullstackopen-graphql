import { FILTERED_BOOK_LIST } from "../queries"
import { useQuery } from '@apollo/client/react'
import BookTable from "./BookTable"

const Recommend = ({ show, favoriteGenre }) => {
  const { loading, data } = useQuery(FILTERED_BOOK_LIST, {
    variables: { genre: favoriteGenre },
    skip: !favoriteGenre,
  });

  if (!show) return null

  const books = data.allBooks

  return (
    <div>
      <h2>recommendations</h2>
      {loading || !data ? (<div>loading...</div>) : (
        <>
          <p>books in your favorite genre <b>{favoriteGenre}</b></p>
          <BookTable books={books} />
        </>
      )}
    </div>
  )
}

export default Recommend