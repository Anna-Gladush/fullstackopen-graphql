import { useState } from "react"
import { useMutation } from '@apollo/client/react'
import { EDIT_BIRTHYEAR, ALL_AUTHORS } from '../queries'

const BirthyearForm = ({ authors }) => {
  const [name, setName] = useState('')
  const [year, setYear] = useState('')

  const [editBirthyear] = useMutation(EDIT_BIRTHYEAR, {
    refetchQueries: [
      { query: ALL_AUTHORS },
    ]
  })

  const submit = e => {
    e.preventDefault()
    editBirthyear({ variables: { name, setBornTo: Number(year) } })
    setName('')
    setYear('')
  }
  return (
    <div>
      <h3>Set birthyear</h3>
      <form onSubmit={submit}>
        <select onChange={({ target }) => setName(target.value)} name="name" value={name} >
          {authors.map(author => (
            <option key={author.name} value={author.name} >{author.name}</option>
          ))}
        </select>
        <label>
          born <input
            type="number"
            value={year}
            onChange={({ target }) => setYear(target.value)}
          />
        </label>
        <button type='submit'>update author</button>
      </form>
    </div>
  )
}

export default BirthyearForm