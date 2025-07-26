import { Router } from 'express'
const route = Router();

import{postuser,getuser} from '../controllers/user.controller.js'

route.post("/user/create", postuser);
route.get("/user",getuser)

export {route}
