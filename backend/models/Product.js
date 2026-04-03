const mongoose = require("mongoose")
const schema = new mongoose.Schema({
    name:{
        type:String ,
        required:true
    },
    category :{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    offerPrice:{
        type:Number,
        required:true
    },
    image :{
        type:Array,
        required:true
    },
    inStock :{
        type:Boolean,
        default:true
    },
    description :{
        type:Array,
        required:true
    }
},{timestamps:true})

const Product = mongoose.model("product",schema)

module.exports = {
    Product
}