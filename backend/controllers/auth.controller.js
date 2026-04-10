const { User, main } = require("../models/User");
const { Product } = require('../models/Product');

const bcrypt = require("bcryptjs");
var jwt = require('jsonwebtoken');

const register = async (req,res,next) => {
    const {name,email,password} = req.body
    try {
        await main();
        if((!name)||(!email)||(!password)) {
            return res.json({
                success:false,
                message:"missing details"
            })
        }
        const user = await User.findOne({email})
        if(user) {
            return res.json({
                success:false,
                message:"user is already exists"
            })
        }
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);
        const newUser = new User({
            name,
            email,
            password:hashPassword
        })
        const savedUser = await newUser.save();
        var token = jwt.sign({ userId:newUser._id }, 'shhhhh') 
        res.cookie("token",token,{
            maxAge:1000*60*60*24*7
        })      
        res.json({
            success:true,
            message:"the registeration operation is done",
            user:savedUser

        })
    } catch (error) {
        res.json({
            success:false,
            message:error.message,
        })
        
    }


}
const login = async(req,res,next) => {
    const {email,password} = req.body
    try {
        await main();
        const user = await User.findOne({email})
        if(!user) {
            return res.json({
                success:false,
                message:"you must sign up before"
            })
        }
        const check = await bcrypt.compare(password,user.password)
        if(!check) {
            return res.json({
                success:false,
                message:"password is wrong"
            })
        }
        const token = await jwt.sign({ userId:user._id }, 'shhhhh')
        res.cookie("token",token)
        res.json({
            success:true,
            message:"login operation is successfully",
            user
        })

    } catch (error) {
        res.json({
            success:false,
            message:error.message,
            user
        })    
    }

}
const isAuth = async (req,res,next)=> {
    try {
        const {token} = req.cookies;
        console.log(token)
        const decoded = await jwt.verify(token, 'shhhhh')
        if(!decoded) {
            return res.json({
                success:false,
                message:"you is not autherized"
            })

        }
        req.id = decoded.userId
        next()
    } catch (error) {
        res.json({
            success:false,
            message:error.message
        })
    }
}

const verify = async (req,res,next)=> {
    const {id} =  req
    try {
        await main();
        const user = await User.findById(id)
        if(id) {
            res.json({
                success:true,
                user
            })
        }
    } catch (error) {
        res.json({
            success:false,
            message:error.message
        })
    }
}
const logout = async(req,res,next)=> {
    try {
        res.clearCookie('token')
        res.json({
            success:true
        })
    } catch (error) {
        res.json({
            success:false,
            message:error.message
        })
        
    }

}

const addTocart = async(req,res,next)=> {
    const {id} = req
    const {productId} = req.body
    try {
        await main()
        const user = await User.findById(id)
        const cartData = structuredClone(user.cartData)
        if(cartData[productId]) {
            cartData[productId]++
        }else {
            cartData[productId] = 1;
        }
        user.cartData = cartData;
        await user.save();
        res.json({
            success:true,
            message:"product is added"
        })
    } catch (error) {
        res.json({
            success:false,
            message:error.message
        })
    }

}
const updateCart = async(req,res,next)=> {
    const {id} = req;
    const {productId,value} = req.body
    try {
        await main();
        const user = await User.findById(id)
        const cartData = structuredClone(user.cartData);
        cartData[productId] = Number(value )
        user.cartData=cartData
        await user.save();
        res.json({
            success:true,
            message:"product is updated"
        })
    } catch (error) {
        res.json({
            success:false,
            message:error.message
        })
        
    }

}
const removeFromCart = async (req,res,next) => {
    const {id} = req;
    const {productId} = req.body
    try {
        await main();
        const user = await User.findById(id)
        const cartData= structuredClone(user.cartData);
        delete cartData[productId] 
        user.cartData= cartData
        await user.save();
        res.json({
            success:true,
            message:"product is deleted",
            cart:user.cartData
        })
    } catch (error) {
        res.json({
            message:error.message,
            success:false
        })
        
    }
}

const getCart = async (req,res,next)=> {
    const {id} = req
    try {
        await main();
        const user =  await User.findById(id)
        res.json({
            success:true,
            cart:user.cartData
        })

    } catch (error) {
        res.json({
            success:false,
            message:error.message
        })
    }

}
module.exports = {
    register,login,isAuth,addTocart,verify,updateCart,removeFromCart,logout,
   getCart
    
}