const { setAddress, getAddressById } = require("../controllers/address.controller");
const {  isAuth } = require("../controllers/auth.controller");


const addressRouter = require("express").Router();
addressRouter.route("/setAddress").post(isAuth,setAddress)
addressRouter.route("/getAddress").get(isAuth,getAddressById)

module.exports = {
    addressRouter
}