const { isAuth, addTocart, updateCart, removeFromCart, getCart } = require("../controllers/auth.controller")
const { getAllProducts, getProductById } = require("../controllers/product.controller")

const productRouter = require("express").Router()

productRouter.route("/addProduct").post(isAuth,addTocart)
productRouter.route("/updateProduct").post(isAuth,updateCart)
productRouter.route("/deleteProduct").post(isAuth,removeFromCart)
productRouter.route("/getCart").get(isAuth,getCart)
productRouter.route("").get(getAllProducts)
productRouter.route("/:id").get(getProductById)



module.exports = {
    productRouter
}