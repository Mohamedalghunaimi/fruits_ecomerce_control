const { isAuth } = require("../controllers/auth.controller");
const { addOrder, getAllOrders, getOrderById } = require("../controllers/orders.controller");

const orderRouter = require("express").Router();
orderRouter.route("/add").post(isAuth,addOrder)
orderRouter.route("/orders").get(isAuth,getOrderById)


module.exports = {
    orderRouter
}