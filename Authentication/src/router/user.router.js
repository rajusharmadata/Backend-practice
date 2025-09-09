import { Router } from 'express'
import { login, signup } from '../controller/auth.controller.js'
import { auth, isAdmin, isStudent } from '../middleware/auth.middleware.js'
const route = Router()

route.post('/user/signup', signup)
route.post('/login', login)

// Test route for the cheaking
route.get('/test',auth,(req, res) => {
    res.status(200).json({
        success: true,
        mesage:"test route is working ok "
    })
})
route.get('/student', auth,isStudent, (req, res) => {
  res.status(200).json({
    success: true,
    mesage: 'Wellcome to the Student prottected route  ',
  })
})

route.get('/Admin', auth, isAdmin, (req, res) => {
  res.status(200).json({
    success: true,
    mesage: 'Wellcome to the Admin prottected route  ',
  })
})
export { route }
