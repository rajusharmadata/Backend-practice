import dotenv from 'dotenv'
import express from 'express'

const app = express()

dotenv.config({ path: '.env' })

const port = process.env.PORT || 3000
// middleware
app.use(express.json());
// router
import { route } from './router/user.router.js'
app.use('/api/v1',route)

/// db connection
import { dbConnection } from './config/db.js'
dbConnection()
app.listen(port, () => {
  console.log(`app listion on port ${port}`)
})
