const express = require("express") 
const app = express()
const port = 8002
const {handleconnection} = require("./connection.js")
const { mongoose } = require("mongoose")
const router = require("./routes/urlroute.js")
const urlShortner = require("./models/urlmodel.js")
app.use(express.json())

app.use("/url" ,router)







handleconnection("mongodb://127.0.0.1:27017/short-url-duplicate").then(()=>{
    console.log("mongoDB connected !!")
}).catch((err)=>{
console.log(`err in monogdb connection ${err}`)
})
mongoose.connection.syncIndexes(); 









app.listen(port,()=>{
console.log(`server is listening t port ${port}`)
})