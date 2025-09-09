const express = require('express')

const app = express()
app.listen(3000, () => {
  console.log('Server is ruuning on the part 3000')
})

// used the parese req.body in express -> put or post
const body_parse = require('body-parser')
// specifically parse json data & add it to the request .Body object
app.use(body_parse.json())
// get request
app.get('/', (req, res) => {
  res.send('hello jee kasie ho sare ')
})
// post request

app.post('/api/user', (req, res) => {
  const user = req.body
  console.log(user.name)
  console.log(user.village)
  res.send('data is send sussefuly')
})
// requrid the mongoose
const mongoose = require('moongoose')
// connect the mongoose db
mongoose
  .connect('mongodb://localhost:27017/mydatabase', {
    usNewurlParser: true,
    useUnifiedTopology: true,
  }) // handle then
  .then(() => {
    {
      console.log('connection is sussefuly')
    }
  }) // handle catch
  .catch(() => {
    console.log('data base error ')
  })
