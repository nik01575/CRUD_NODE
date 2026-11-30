const express = require('express')
const app = express()
const db = require('./db')

const bodyParser = require('body-parser')
const Person = require('./models/personSchema')
require('dotenv').config()

let PORT = process.env.PORT || 3000

app.use(bodyParser.json()) // req.body


//! Import the router files
const personRoutes = require('./routes/personRoutes')

//! Use the routers
app.use('/person', personRoutes);


app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}...`)
})