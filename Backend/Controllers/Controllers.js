let express=require("express")
let App=express.Router()

App.use(express.json())

let  AuthController=require("./Auth/AuthController");
let ProductController=require("./ProductsContorller/ProductController");

App.use("/AuthController",AuthController)
App.use("/ProdController",ProductController)

module.exports=App