const { login, register, isAuth, verify, logout } = require("../controllers/auth.controller");

const authRouter = require("express").Router();
authRouter.route("/login").post(login)
authRouter.route("/register").post(register)
authRouter.route("/isAuth").get(isAuth,verify)
authRouter.route("/logout").get(isAuth,logout)


module.exports = {
    authRouter
}