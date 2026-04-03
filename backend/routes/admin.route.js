const { addItem, isAdmin, getAllProducts, loginAsAdmin, isAuthAsAdmin, adminLogout, updateProductStocky } = require("../controllers/product.controller");
const {getAllOrders} = require("../controllers/orders.controller")
const { upload } = require("../middlewares/multer");

const adminRouter = require("express").Router();
adminRouter.route("/add").post(isAdmin,upload.fields([
    {
        name:"image1",
        maxCount:1
    },
    {
        name:"image2",
        maxCount:1
    },
    {
        name:"image3",
        maxCount:1
    },
    {
        name:"image4",
        maxCount:1
    }
]),addItem)
adminRouter.route("/allProducts").get(isAdmin,getAllProducts)
adminRouter.route("/allOrders").get(isAdmin,getAllOrders)
adminRouter.route("/login").post(loginAsAdmin)
adminRouter.route("/isAuth").get(isAdmin,isAuthAsAdmin)
adminRouter.route("/logout").get(isAdmin,adminLogout)
adminRouter.route("/updateStock").post(isAdmin,updateProductStocky)



module.exports = {
    adminRouter
}