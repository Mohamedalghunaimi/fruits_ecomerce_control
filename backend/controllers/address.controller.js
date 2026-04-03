const { Address } = require("../models/Address");
const { main } = require("../models/User")

const setAddress = async(req,res,next)=> {
    const userId = req.id
    const {address} = req.body
    //console.log("adddd",address)
    try {
        await main();
        const address = await Address.findOne({userId})
        if(!address) {
            const newAddress = new Address({
                ...address,userId
            })
            await newAddress.save();

        }else {
            const x= await Address.findOneAndUpdate({userId},{...req.body.address},{new:true})
            //console.log(x)

        }
    res.json({
        success:true,
        message:"address is added"
    })
    } catch (error) {
        console.log(error)
        res.json({
            success:false,
            message:error.message
        })
        
    }
}

const getAddressById = async (req,res,next)=> {
    const userId = req.id
    try {
        await main();
        const address = await Address.findOne({userId})
        res.json({
            success:true,
            address
        })
    } catch (error) {
        res.json({
            success:false,
            message:error.message
        })
        
    }
}
module.exports = {
    setAddress,getAddressById
}