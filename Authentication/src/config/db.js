import mongoose from 'mongoose'

const dbContion = async () => {
  try {
    const Mongoose = await mongoose.connect(process.env.MONGO_URL)
    console.log('Db is connected Successfully ...')
    // console.log(Mongoose)
  } catch (error) {
    console.log('mongoose connstion failed ...')
    console.error(error)
    process.exit(1)
  }
}

export { dbContion }
