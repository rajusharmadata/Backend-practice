import { Router } from 'express'
import { login, sinup } from '../controller/auth.controller.js'
const route = Router()

route.post('/user/sinup', sinup)
route.post('/user/login', login)

export { route }
