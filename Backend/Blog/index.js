import dotenv from 'dotenv' // import the dotenv
import express from 'express' // import the  express
const app = express()
dotenv.config({ path: '.env' }) // load the env content on the process.env file 
const PORT = process.env.PORT || 8080
// middel ware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// import the route
import { route } from './router/blog.router.js'
app.use('/api/v1', route)

// import the db
import { dbConnection } from './db/db.js'
dbConnection()

app.listen(PORT, () => {
  console.log('Server is running on the port of ', PORT)
})
