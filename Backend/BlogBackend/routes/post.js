const express = require('express')
const { createPost } = require('../controllers/createPost')
const { getPost } = require('../controllers/getPost')

// take a express Router and use it
const route = express.Router()
route.post('/createPost', createPost)
route.get('/getpost/:id', getPost)

module.exports = route
