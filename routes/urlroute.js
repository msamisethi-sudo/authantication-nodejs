const express = require("express")
const router = express.Router()
const { handlecreateurlShortner} = require("../controllers/urlcontroller.js")
router.post('/',handlecreateurlShortner)
module.exports = router