import { Like } from '../models/like.model.js'
import { Post } from '../models/post.model.js'
const likepost = async (req, res) => {
  try {
    const { post, user } = req.body
    const like = new Like({
      post,
      user,
    })
    // save the like on data base
    const savelike = await like.save()
    // updata the post collection basic on this
    const updatepost = await Post.findByIdAndUpdate(
      post,
      { $push: { likes: savelike._id } },
      { new: true }
    )
      .populate('likes')
      .exec()

    res.status(202).json({
      sucess: true,
      data: updatepost,
      message: 'like successfully',
    })
  } catch (error) {
    console.error(error)
    res.status(505).json({
      sucess: false,
      data: null,
      message: error.message,
    })
  }
}

const unlikepost = async (req, res) => {
  try {
    const { post, like } = req.body
    // find and delet like collection
    const deletlike = await Like.findOneAndDelete({ post: post, _id: like })
    // updated the post collection
    const updatedpost = await Post.findByIdAndUpdate(
      post,
      {
        $pull: { likes: deletlike._id },
      },
      { new: true }
    )
    res.status(202).json({
      success: true,
      data: updatedpost,
      message:'success unlike '
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      success: false,
      data: null,
      message: error.message,
    })
  }
}
export { likepost, unlikepost }
