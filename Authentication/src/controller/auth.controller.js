import bcrypt from 'bcrypt'
import { User } from '../models/user.model.js'
import jwt from 'jsonwebtoken'

const signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body

    // Check if user already exists
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User is already signed up.',
      })
    }

    // Hash the password
    let hashedPassword
    try {
      hashedPassword = await bcrypt.hash(password, 10)
    } catch (error) {
      console.error(error)
      return res.status(500).json({
        success: false,
        message: 'Failed to hash password.',
      })
    }

    // Create the user
    const savedUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    })

    return res.status(201).json({
      success: true,
      data: savedUser,
      message: 'User signed up successfully.',
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({
      success: false,
      data: null,
      message: error.message,
    })
  }
}

const login = async (req, res) => {
  try {
    const { email, password } = req.body

    // Find user by email
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User is not signed up.',
      })
    }

    // Compare password
    const isPasswordMatch = await bcrypt.compare(password, user.password)
    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Incorrect password.',
      })
    }

    // Create JWT payload
    const payload = {
      id: user._id,
      email: user.email,
      role: user.role,
    }

    // Sign JWT
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: '24h',
    })

    // Set cookie options
    const cookieOptions = {
      expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
      httpOnly: true,
    }

    // Set cookie and return response
    res.cookie('token', token, cookieOptions)

    return res.status(200).json({
      success: true,
      token,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: token,
      },
      message: 'Login successful.',
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({
      success: false,
      message: 'Something went wrong during login.',
    })
  }
}

export { signup, login }
