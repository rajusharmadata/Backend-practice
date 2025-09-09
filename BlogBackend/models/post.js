const mongoose = require('mongoose')

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    maxLength: 50,
  },
  description: {
    type: String,
    required: true,
    maxLength: 500,
  },
  likes: {
    type: String,
    required: true,
    default: 0,
  },
  unLikes: {
    type: String,
    required: true,
    default: 0,
  },
  comments: {
    type: String,
    required: true,
    default: 0,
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

const Post = mongoose.model('Post', postSchema)
module.exports = Post
