import { Comment } from '../models/comment.model.js'
import { Post } from '../models/post.model.js'

const commentsave = async (req, res) => {
  // fetch data on request body
  try {
    const { comment, post, user } = req.body

    // Create a new Comment instance
    const commentObj = new Comment({
      post,
      user,
      comment,
    })

    // Save the comment to the database
    const savedComment = await commentObj.save()

    // find the post by ID  the new comment to its comment array
    const updatedPost = await Post.findByIdAndUpdate(
      post,
      { $push: { comments: savedComment._id } },
      { new: true }
    )
      .populate('comments') // populate the comments Array with comment deocument
      .exec()

    res.status(202).json({
      succes: true,
      post: updatedPost,
      message: 'Successfuly comment is created ',
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      error: 'Error while creating comment',
    })
  }
}

export { commentsave }
