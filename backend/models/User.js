const mongoose = require("mongoose")

const main = async()=> {
    await mongoose.connect("mongodb://localhost:27017/test22")
}

const schema = new mongoose.Schema({
    name :{
        type:String,
        required:true
    },
    email : {
        type:String,
        required:true,
        isEmail:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    cartData:{
        type:Object,
        default:{}
    }
},{minimize:false})

const User = mongoose.model("user",schema)

module.exports = {
    User,main
}