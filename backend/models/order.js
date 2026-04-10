const mongoose = require("mongoose")
const schema = new mongoose.Schema({
    userId:{
        type:String,
        required:true
    },
    items:{
        type:Array,
        required:true
    },
    amount:{
        type:Number,
        required:true
    },
    status:{
        type:String,
        required:true
    },
    paymentMethod:{
        type:String,
        required:true
    },
    isPaid: {
        type:Boolean,
        default:false
    },
    address:{
        type:Object,
        required:false
    }

},{timestamps:true})

const Order = mongoose.model("order",schema)

module.exports = {
    Order
}