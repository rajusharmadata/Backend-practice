const express = require('express')

const app = express()

// midelware
app.use(express.json())

require('dotenv').config()

const port = process.env.PORT || 3000

// routes requier
const routes = require('./routes/post')
const comentroutes = require('./routes/commetn')

// mounte the api
app.use('/api/v1', routes)
app.use('/api/v1', comentroutes)

// delecre the rotue to cheak it is workig or not
app.get('/', (res, req) => {
  req.send(`<h1> Blogin page is working </h1>`)
})
// app is listion on the port 8080
app.listen(port, () => {
  console.log(`App is listion on the port ${port}`)
})

const connectDb = require('./config/database')
connectDb()
