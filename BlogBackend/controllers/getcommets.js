const Comment = require('../models/Comment')

exports.getcomments = async (req, res) => {
  const { id } = req.params

  try {
    const response = await Comment.findById(id)
    // case1
    if (!response) {
      res.status(404).json({
        success: false,
        data: null,
        message: 'wrong id & This id is not exist ',
      })
    }

    res.status(202).json({
      success: true,
      data: response,
      message: 'data succesfully find',
    })
  } catch (error) {
    console.error(error)
    res.status(505).json({
      success: false,
      data: null,
      message: error.message,
    })
  }
}
