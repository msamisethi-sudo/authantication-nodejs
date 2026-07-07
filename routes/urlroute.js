const express = require("express")
const router = express.Router()
const { handlecreateurlShortner,handleAnalytics} = require("../controllers/urlcontroller.js")
router.post('/',handlecreateurlShortner)
router.get("/analytics/:shortId",handleAnalytics)
module.exports = router