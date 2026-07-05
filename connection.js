const mongoose = require("mongoose")
async function handleconnection (url) {
    return mongoose.connect(url)
}

module.exports = {
    handleconnection
}