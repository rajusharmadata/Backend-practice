const mongoose = require('mongoose')

const commentSchema = new mongoose.Schema({
  comments: {
    type: String,
    required: true,
    maxLength: 200,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
})

const Comment = mongoose.model('Comment', commentSchema)
module.exports = Comment
