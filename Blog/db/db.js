import mongoose from 'mongoose'

const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGOOSE_DB_URL)
    console.log('Db is connected ....................')
  } catch (error) {
    console.log('Db connection Error ')
    console.error(error.message)
    // Exit the app if DB connection fails
    process.exit(1)
  }
}
export { dbConnection }
