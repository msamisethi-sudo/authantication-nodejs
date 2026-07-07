const {mongoose } = require("mongoose")

const url =  new mongoose.Schema({
shortId :{
    type:String,
    required:true,
    unique : true
},
redirected : {
    type : String,
    required : true,
   
},
visitedHistory :[{timestamps :{type : Number}}]
},
{timestamps:true}
)

const urlShortner =  mongoose.model("urlShortner",url)

module.exports = urlShortner