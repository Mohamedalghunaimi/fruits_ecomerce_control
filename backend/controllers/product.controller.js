var jwt = require('jsonwebtoken');
const { main } = require('../models/User');
const { Product } = require('../models/Product');
const { cloudinary } = require('../middlewares/cloudinary');

require("dotenv").config()

const addItem = async(req,res,next)=> {
    const {name,category,price,offerPrice,description}= req.body;
    const image1 = req.files["image1"]&&req.files["image1"][0]
    const image2 = req.files["image2"]&&req.files["image2"][0]
    const image3 = req.files["image3"]&&req.files["image3"][0]
    const image4 = req.files["image4"]&&req.files["image4"][0]

    try {
    const images = [image1,image2,image3,image4].filter((image)=> {
        if(image) {
            return true
        }
        return false
    })
    const urlImages = await Promise.all(
        images.map(async(image)=> {
        const result = await cloudinary.uploader.upload(image.path, {
            folder: 'my_uploads', 
        });
        return result.secure_url;
    })
    )    
    await main();
    const product = new Product({
        name,
        offerPrice:Number(offerPrice),
        price:Number(price),
        category,
        image:[...urlImages],
        description:description.split(","),
    })
    await product.save()
    res.json({
        success:true,
        message:"product is added to database"

    })
    } catch (error) {
        res.json({
            success:false,
            message:error.message
        })
        
    }
}


const loginAsAdmin = async (req,res,next)=> {
    const {email,password} = req.body
    try {
        if((!email)||(!password)) {
            return res.json({
                success:false,
                message:"there is missing data"
            })
        }
        if(email!==process.env.Admin_email||password!==process.env.Admin_password) {
            return res.json({
                success:false,
                message:"not authorized"
            })
        }
        const token = await jwt.sign({email},'shhhhh1')
        res.cookie("adminToken",token)
        res.json({
            success:true,
            message:"you is the admin"
        })


    } catch (error) {
        res.json({
            success:false,
            message:error.message
        })
        
    }
}
const isAdmin = async(req,res,next)=> {
    try {
        const {adminToken} = req.cookies
        const decoded = await jwt.verify(adminToken,'shhhhh1')
        if(decoded.email!==process.env.admin_email) {
            return res.json({
                success:false,
                message:"you are not the admin"
            })
        }
        req.email = decoded.email;
        next()
    } catch (error) {
        console.log(error)
        res.json({
            success:false,
            message:error.message
        })
        
    }

}

const isAuthAsAdmin = async (req,res,next) => {
    try {
        if(req.email) {
            res.json({
                success:true
            })
        }
    } catch (error) {
        res.json({
            success:false,
            message:error.message
        })
        
    }
}

const adminLogout = async(req,res,next)=> {
    try {
        res.clearCookie('adminToken');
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
const getAllProducts = async (req,res,next)=> {
    try {
        await main();
        const products = await Product.find({
            inStock:true
        })
        res.json({
            success:true,
            products
        })
    } catch (error) {
        res.json({
            success:false,
            message:error.message
        })
        
    }
}
const getProductById = async(req,res,next) => {
    const {id} = req.params
    console.log(id)
    try {
        await main()
        const product = await Product.findOne({_id:id,inStock:true})
        if(!product) {
            return res.json({
                success:false,
                message:"there is nothing"
            })
        }
        res.json({
            success:true,
            product
        })
    } catch (error) {
        console.error(error)
        res.json({
            success:false,
            message:error.message
        })
        
    }
}
const removeProductById = async(req,res,next) => {
    const {id} = req.body
    try {
        await main();
        const product = await Product.findByIdAndDelete(id);
        res.json({
            success:true,
            message:"product is removed"
        })
    } catch (error) {
        res.json({
            success:false,
            message:error.message
        })
    }
}

const updateProductStocky = async(req,res,next)=> {
    const {productId} = req.body
    try {
        await main();
        
        const product = await Product.findById(productId)
        if(product.inStock) {
            product.inStock=false
        }
        else {
            product.inStock=true
        }
        const newProduct = await product.save()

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
module.exports = {
    addItem,loginAsAdmin,isAdmin,isAuthAsAdmin,getAllProducts,getProductById,
    removeProductById,adminLogout,updateProductStocky
}