const { isAuth, addTocart, updateCart, removeFromCart, getCart } = require("../controllers/auth.controller")

const productRouter = require("express").Router()

productRouter.route("/addProduct").post(isAuth,addTocart)
productRouter.route("/updateProduct").post(isAuth,updateCart)
productRouter.route("/deleteProduct").post(isAuth,removeFromCart)
productRouter.route("/getCart").get(isAuth,getCart)



module.exports = {
    productRouter
}