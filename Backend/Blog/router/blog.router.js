import { Router } from 'express'

const route = Router()

// import the controller
import { commentsave } from '../controllers/comment.controller.js'
import { likepost, unlikepost } from '../controllers/like.controller.js'
import { createPost, getpost } from '../controllers/post.controller.js'
route.post('/comment/create', commentsave)
route.post('/post/create', createPost)
route.get('/posts', getpost)
route.post('/likes/like', likepost)
route.post('/likes/unlike', unlikepost)

export { route }
