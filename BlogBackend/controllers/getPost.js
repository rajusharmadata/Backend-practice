const Post = require('../models/post')

exports.getPost = async (req, res) => {
  const { id } = req.params
  try {
    const response = await Post.findById(id)
    // case first id is worng that is
    if (!response) {
      res.status(404).json({
        success: false,
        data: 'This  id is not exist ',
        message: 'try defrent id ...',
      })
    }
    // case 202
    res.status(202).json({
      success: true,
      data: response,
      message: 'data is successfully get it ',
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({
      success: false,
      data: 'data is not found',
      message: error.message,
    })
  }
}
