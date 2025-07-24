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
      required: true, // ✅ corrected spelling
    },
  },
  {
    timestamps: true,
  }
)

const Comment = mongoose.model('Comment', commentSchema)

export { Comment }
