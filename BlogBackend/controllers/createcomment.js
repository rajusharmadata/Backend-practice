const Comment = require('../models/Comment')

exports.CreteComment = async (req, res) => {
  const { comments } = req.body
  try {
    const response = await Comment.create({ comments })
    res.status(202).json({
      success: true,
      data: response,
      message: 'Comments create Succesfully',
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({
      success: false,
      data: 'Not create any data ',
      message: error.message,
    })
  }
}
