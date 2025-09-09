import mongoose from 'mongoose'

const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGOOSE_URL)
    console.log('Db is connected succesfully ......')
  } catch (error) {
    console.log('mongoose connection error ')
    console.error(error)
    process.exit(1)
  }
}

export { dbConnection }
