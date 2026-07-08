const express = require("express")
const router = express.Router()
const urls = require('../models/urlmodel')
router.get("/", (  async (req,res)=>{
 const allurl  = await  urls.find({})   
res.render("home.ejs",{urls :allurl} )


}))



router.get("/signup",(req,res)=>{
    res.render("signup.ejs")
})


router.get("/login",(req,res)=>{
     res.render("login.ejs")
})


module.exports = router