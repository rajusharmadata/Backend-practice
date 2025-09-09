const mongooes = require('mongoose')
const dotenv = require('dotenv')
dotenv.config()

const ConnectDb = async () => {
  try {
    mongooes.connect(process.env.DB_URL)
    console.log('"Database is connected .. ')
  } catch (error) {
    console.log('Db connection failed .... ')
    console.log(error)
    process.exit(1)
  }
}

module.exports = ConnectDb
