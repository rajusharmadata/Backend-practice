import mongoose, { Schema } from 'mongoose'

const commentSchema = Schema(
  {
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Post',
    },
    user: {
      type: String,
      required: true, // ✅ corrected spelling
    },
    comment: {
      type: String,
      required: true, //  corrected spelling
    },
  },
  {
    timestamps: true,
  }
)
// Creating a Mongoose model named "Comment" using the commentSchema.
// The first parameter is the name of the collection (Mongoose will create a collection called "comments" in the database).
// The second parameter is the schema that defines the structure of documents in this collection.
// This model allows us to interact with the "comments" collection (e.g., create, read, update, delete).
const Comment = mongoose.model('Comment', commentSchema)

export { Comment }
