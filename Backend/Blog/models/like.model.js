import mongoose, { Schema } from 'mongoose'

const likeSchema = Schema(
  {
    post: {
      type: mongoose.Schema.Types.ObjectId, // it refer the post object id
      ref: 'Post',
    },
    user: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

// export
const Like = mongoose.model('Like', likeSchema)
export { Like }
