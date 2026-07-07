const express = require("express")
const router = express.Router()
const urls = require('../models/urlmodel')
router.get("/", (  async (req,res)=>{
 const allurl  = await  urls.find({})   
res.render("home.ejs",{urls :allurl} )
}))









module.exports = router