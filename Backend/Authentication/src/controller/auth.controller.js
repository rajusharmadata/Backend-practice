import bycrpt from 'bcrypt'
import { User } from '../models/user.model.js'
const sinup = async (req, res) => {
  try {
    // :: Step 1
    const { name, email, password, role } = req.body

    // case-1 When User is exit or not  cheak it   :: Step 2
    const existinguser = await User.findOne({ email })
    if (existinguser) {
      return res.status(400).json({
        status: false,
        message: 'User is Allready Exist..',
      })
    }
    // Secure the password  mesans hasing the password    :: Step 3
    let hashPassword
    try {
      hashPassword = await bycrpt.hash(password, 10)
    } catch (error) {
      console.error(error)
      res.status(500).json({
        succes: false,
        message: 'Hashpassword process  is failed ok ',
      })
    }

    // case-2 When user is not exits Then create Account  :: Step 4
    const savedata = await User.create({
      name,
      email,
      password: hashPassword,
      role,
    })
    res.status(202).json({
      succes: true,
      data: savedata,
      message: 'Successfully sinup user ',
    })
  } catch (error) {
    console.error(error)
    res.status(505).json({
      succes: false,
      data: nulll,
      message: error.message,
    })
  }
}

const login = async (req, res) => {
  // email and password
  try {
    const { email, password } = req.body

    // find the user detials on the email
    const userdata = await User.findOne({ email: email })
    // cheak the use exist or not when exist then return user not exit
    if (!userdata) {
      return res.status(404).json({
        succes: false,
        message: 'User is not exist ',
      })
    }
    const matchpassword = await bycrpt.compare(password, userdata.password)
    if (!matchpassword) {
      return res.status(404).json({
        succes: false,
        message: 'password is not mattche ',
      })
    } else {
      return res.status(202).json({
        succes: true,
        data: userdata,
        message: 'successfully login ',
      })
    }
  } catch (error) {
    console.error(error)
    res.status(500).json({
      succes: false,
      message: 'somthing is error ',
    })
  }
}

export { login, sinup }
