import dotev from 'dotenv'
import express from 'express'

const app = express()
dotev.config({
  path: '.env',
})

const port = process.env.PORT || 500
// middleware
app.use(express.json())
// Rotes & mounting
import { route } from './src/router/user.router.js'
app.use('/api/v1', route)

import { dbContion } from './src/config/db.js'
dbContion()
app.listen(port, () => {
  console.log('application is running on port ', port)
})
