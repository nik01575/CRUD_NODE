const mongoose = require('mongoose')
require('dotenv').config()

// Define the mongoDb connection url.
// const mongoURL = "mongodb://127.0.0.1:27017/person"
// const mongoURL = "mongodb+srv://nik:abcnik@clusterdemo.gggj7wx.mongodb.net/"
const mongoURL = process.env.mongoURL

// Set up mongoDb connection
mongoose.connect(mongoURL)

// Set teh default connection
// mongoose maintain a default connection object representing the mongodb connection.
let db = mongoose.connection

// Define Event Listener for Database connection.
db.on('connected',()=>{
    console.log("Connected to the MongoDB Server...")
})
db.on('error',(err)=>{
    console.log("Something went wrong...", err)
})
db.on('dissconnected',()=>{
    console.log("Disconnected to MongoDB Server")
})

module.exports = db


