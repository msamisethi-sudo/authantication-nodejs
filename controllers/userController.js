const User = require("../models/usersModel.js")
const mongoose = require("mongoose")
async function handleCreateUserSignup (req,res) {
const {name,email,password} = req.body
await User.create({
    name,
    email,
    password
})
return res.redirect("/")
}

async function handleUserlogin(req,res) {
const {email,password} = req.body


const finduser = await User.findOne({email,password})
if(!finduser){
   return res.render("login.ejs",{
error : "something is wrong"
    })
}

   return  res.redirect("home.ejs")
}

module.exports = {
    handleCreateUserSignup,
    handleUserlogin
}
