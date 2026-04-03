const express = require("express")
const app = express()
const cors = require("cors")
const bodyParser = require("body-parser")
const { authRouter } = require("./routes/auth.route")
const cookieParser = require("cookie-parser")
const { productRouter } = require("./routes/product.route")
const { adminRouter } = require("./routes/admin.route")
const { orderRouter } = require("./routes/order.route")
const { addressRouter } = require("./routes/address.route")
require("dotenv").config()
app.use(bodyParser.urlencoded({extended:true}))
app.use(bodyParser.json())
app.use(cookieParser())
app.use(cors({
    origin:['http://localhost:3000','http://localhost:5173'],
    credentials:true

}))


app.use("/api/auth",authRouter)
app.use("/api/product",productRouter)
app.use("/api/admin",adminRouter)
app.use("/api/order",orderRouter)
app.use("/api/address",addressRouter)
app.listen(process.env.PORT||5000,()=> {
    console.log(`welcome from port ${process.env.PORT} `)
})