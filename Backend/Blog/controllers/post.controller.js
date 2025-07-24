import { Post } from '../models/post.model.js'

const createPost = async (req, res) => {
  const { title, body } = req.body
  console.log(title, body)
  try {
    const post = new Post({
      title,
      body,
    })
    const savePost = await post.save()
    res.status(201).json({
      success: true,
      post: savePost,
      message: 'Post is successfully created',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
      data: null,
    })
  }
}

const getpost = async (req, res) => {
  try {
    const response = await Post.find({})
      .populate('comments')
      .populate('likes')
      .exec()
    res.status(202).json({
      Sucess: true,
      data: response,
      message: 'All post get it ',
    })
  } catch (error) {
    res.status(505).json({
      success: false,
      data: null,
      message: 'error aaraa hai hamara controller ke ander ',
    })
  }
}

export { createPost, getpost }
