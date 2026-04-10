const { Order } = require("../models/order");
const { Product  } = require("../models/Product");
const { main, User  } = require("../models/User");
require("dotenv").config()

const stripe = require("stripe")(process.env.stripe_secret)

const addOrder = async(req,res,next)=> {
    const userId = req.id
    const {items,paymentMethod,amount} = req.body
    const {origin}=req.headers
    console.log(process.env.stripe_secret)
    if(!stripe&&paymentMethod!=='cash on delivery') {
        return res.json({
            success:false,
            message:"payment error"
        })
    }
    
    try {
        await main()
        const newOrder = new Order({
            ...req.body,status:"place order",isPaid:false,userId
        })
        const savedOrder = await newOrder.save();
        await User.findByIdAndUpdate(userId,{cartData:{}})
        if(paymentMethod==="online payment") {
            let line =[];
            items.forEach((item) => {
                line.push({
                    price_data:{
                    currency:"usd",
                    product_data:{
                        name:item.name
                    },
                    unit_amount:item.offerPrice*100
                },
                quantity:item.quantity
                })
            });
            line.push({
                price_data:{
                currency:"usd",
                product_data:{
                    name:"fee"
                },
                unit_amount:0.2*amount*1000
                },
                quantity:1
            })
            const session = await stripe.checkout.sessions.create({
                payment_method_types: ['card'],
                line,
                mode:"payment",
                success_url: `${origin}/verifiy?orderId=${savedOrder._id}`,
                cancel_url: `${origin}/cart`,
            })
            res.json({
                success:true,
                url:session.url
            })
        }else {
        res.json({
            success:true,
            message:"order is added"
        })
        }
        

    } catch (error) {
        console.log(error)
        res.json({
            success:false,
            message:"somthing went wrong in server"
        })    
    }
}

const getAllOrders = async(req,res,next)=> {
    try {
        await main();
        const orders = await Order.find({})
        res.json({
            success:true,
            orders
        })
    } catch (error) {
        res.json({
            success:false,
            message:error.message
        })
    }

}
const getOrderById = async(req,res,next)=> {
    const {id} = req
    try {
        await main();
        const orders = await Order.find({
            userId:id
        })
        res.json({
            success:true,
            orders
        })
    } catch (error) {
        res.json({
            success:false,
            message:error.message
        })
        
    }

}

module.exports = {
    addOrder,getAllOrders,getOrderById
}
