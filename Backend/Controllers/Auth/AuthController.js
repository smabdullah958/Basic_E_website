let SignUpMiddleWare=require("../../Middleware/SignUpMiddleware")
const cookieParser = require("cookie-parser");
let express=require("express");

let App=express.Router()
App.use(cookieParser());
App.use(express.json())

let SignUpAuth=require("./SignUpAuth");
const LogInAuth = require("./LogInAuth");
let LogOutAuth=require("./LogOutAuth")
let verifyLogin=require("./VerifyLogIn")

App.post("/SignUp",SignUpMiddleWare,SignUpAuth);
App.post("/LogIn",LogInAuth);
App.get("/LogOut",LogOutAuth);
App.get("/verifyLogin",verifyLogin) 

module.exports=App;