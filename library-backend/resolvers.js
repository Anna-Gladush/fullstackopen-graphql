const { v1: uuid } = require('uuid')
const { GraphQLError } = require('graphql')
const Book = require('./models/book')
const Author = require('./models/author')

const resolvers = {
  Query: {
    bookCount: async () => Book.collection.countDocuments(),
    authorCount: async () => Author.collection.countDocuments(),
    allBooks: async (root, args) => {
      if (!args.author && !args.genre) return Book.find({}).populate('author')
      if (args.author) {
        const author = await Author.findOne({name: args.author})
        return Book.find({ author: author._id}).populate('author')
      }
      if (args.genre) {
        return Book.find({ genres: {$all: args.genre }}).populate('author')
      }
    },
    allAuthors: async (root, args) => {
      return Author.find({})
    },
  },
  Mutation: {
    addBook: async (root, args) => {
      const bookExists = await Book.exists({ title: args.title })
      if (bookExists) {
        throw new GraphQLError(`Title must be unique: ${args.title}`, {
          extensions: {
            code: 'BAD_USER_INPUT',
            invalidArgs: args.title
          }
        })
      }

      const authorExists = await Author.findOne({ name: args.author })

      if (!authorExists) {
        const newAuthor = new Author({ name: args.author })

        try {
            await newAuthor.save()
          } catch (error) {
          throw new GraphQLError(`Saving author failed: ${error.message}`, {
          extensions: {
            code: 'BAD_USER_INPUT',
            invalidArgs: args.author,
            error
            }
          })
        }
      }

      const author = await Author.findOne({ name: args.author })
      const book = new Book({ ...args, author: author._id })

      try {
        await book.save()
      } catch (error) {
        throw new GraphQLError(`Saving book failed: ${error.message}`, {
          extensions: {
            code: 'BAD_USER_INPUT',
            invalidArgs: args.title,
            error
          }
        })
      }
      return book.populate('author')
    },
    editAuthor: async (root, args) => {
      const author = await Author.findOne({ name: args.name })

      if (!author) return null
      author.born = args.setBornTo
      try {
        await author.save()
      } catch(error) {
        throw new GraphQLError(`Saving year failed: ${error.message}`, {
          extensions: {
            code: 'BAD_USER_INPUT',
            invalidArgs: args.name,
            error
          }
        })
      }
      return author
    }
  }
}

module.exports = resolvers