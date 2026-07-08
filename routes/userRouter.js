const express = require("express")
const {handleCreateUserSignup,handleUserlogin} = require("../controllers/userController.js")
const router = express.Router()

router.post("/",handleCreateUserSignup)
router.post("/login",handleUserlogin)
module.exports = router