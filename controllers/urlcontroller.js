
const urlShortner = require("../models/urlmodel.js")

const { nanoid }  = require('nanoid') 


async function handlecreateurlShortner (req,res) {
    const body = req.body
if(!body || !body.url) {
    res.status(400).json({
        url : "url is required"
    })

}

const shortId = nanoid()
await urlShortner.create({
    shortId : shortId,
    redirected : body.url,
    visitedHistory : []
})
res.status(200).json({"url": `url shortid is created ${shortId}`})
}

module.exports = {handlecreateurlShortner}