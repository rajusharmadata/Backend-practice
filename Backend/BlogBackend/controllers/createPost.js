const Post = require('../models/post')

exports.createPost = async (req, res) => {
  const { title, description, like, unlike } = req.body
  try {
    const response = await Post.create({ title, description, like, unlike })
    res.status(202).json({
      succes: true,
      data: response,
      message: 'Create succesfully ...',
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      succes: false,
      data: 'Not found it ',
      message: error.message,
    })
  }
}
