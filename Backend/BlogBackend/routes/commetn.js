const express = require('express')

const { CreteComment } = require('../controllers/createcomment')
const { getcomments } = require('../controllers/getcommets')
const router = express.Router()
// Route: POST /create
router.post('/create/comment', CreteComment)
router.get('/getcommetn/:id', getcomments)

module.exports = router
