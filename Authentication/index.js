import dotenv from 'dotenv'
import express from 'express'
import cookieParser from 'cookie-parser'

const app = express()
dotenv.config({
  path: '.env',
})

const port =  process.env.PORT ||  5000
// middleware
app.use(cookieParser())
app.use(express.json())
// Rotes & mounting
import { route } from './src/router/user.router.js'

app.use('/api/v1', route)
app.use('/', (req,res) => {
res.send(`<h1>server is running on the port ${port}</h1>`)
})


import { dbContion } from './src/config/db.js'

dbContion()
app.listen(port, () => {
  console.log('application is running on port ', port)
})
