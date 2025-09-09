import jwt from 'jsonwebtoken'
// auth middleware
const auth = (req, res, next) => {
  try {
    const token = req.body.token
    // case -1 when token is not exit then return the json
    if (!token) {
     return  res.status(500).json({
        success: false,
        message: 'token is not exitst ',
      })
    }
    // case -2 when token is exit then cheak the token is write and wrong
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // case -3 token is write then req.user = decode put it
    console.log(decoded)
    req.user = decoded
    next()
  } catch (error) {
    console.error(error.message)
   return  res.status(500).json({
      success: false,
      message: 'somthing is error in the auth middleware  ',
    })
  }
}
const isStudent = (req, res, next) => {
    try {

    if (req.user.role !== 'Student') {
      res.status(401).json({
        success: false,
        message: 'This is a Protected route  it is not acesabale for other ',
      })
    }
    next()
    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message:"error in the isStudent middleware"
        })
 }
}

const isAdmin = (req, res, next) => {
    try {
        if (req.user.role !== 'Admin') {
            res.status(401).json({
                success: false,
                message:"it is only access for the Admin role ok "
          })
        }
        next()
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            success: false,
            message:"Error in the Admin middlware "
        })
    }
}
export { auth,isStudent,isAdmin }
