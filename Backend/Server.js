require("dotenv").config()
let cors=require("cors")
require("dotenv").config()
console.log(process.env.Port)
let express=require("express");
let App=express()
App.use(cors({
    origin:process.env.frontendURL,
    credentials:true
}));
App.use(express.json())
let Controller=require("./Controllers/Controllers");

App.use("/Controller",Controller)

App.listen(process.env.Port)