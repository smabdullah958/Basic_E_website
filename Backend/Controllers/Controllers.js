let express=require("express")
let App=express.Router()

App.use(express.json())

let  AuthController=require("./Auth/AuthController");

App.use("/AuthController",AuthController)

module.exports=App