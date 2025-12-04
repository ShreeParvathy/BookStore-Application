// import dotenv file
require("dotenv").config()    //load env file

// import express library
const express=require('express')

// import cors
const cors=require("cors")

// import route
const route=require('./routes')

// import databaseconnection filen
require('./databaseConnection')

// create the server-express()
const bookstoreServer=express()

// server using cors
bookstoreServer.use(cors())
bookstoreServer.use(express.json()) //parse json-middleware built-in
bookstoreServer.use(route)


// create PORT
PORT=4000 || process.env.PORT

bookstoreServer.listen(PORT,()=>{
    console.log(`Server running successfully at port ${PORT}`);
    
})
bookstoreServer.get('/',(req,res)=>{
    res.status(200).send( `<h1>Server Started!!</h1>`)
})

bookstoreServer.use('/upload',express.static("./uploads"))