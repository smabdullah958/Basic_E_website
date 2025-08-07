//this file is used to check that user is login or not if a we close a project than reopen

let jwt=require("jsonwebtoken");
require("dotenv").config({path:"../../.env"})


let CheckLogin=async(req,res)=>{
    try{
        let token=req.cookies.token;
        if(!token){
            return res.status(400).json({message:"user is not login",Login:false})
        }
        console.log(process.env.Password)
        let decode=jwt.verify(token,process.env.Password)
        console.log("decode successfully",decode);
        console.log(decode.UserRole)
        return res.status(200).json({message:"user is Login",Login:true,
            UserRole:decode.UserRole
        })
    }
    catch(error){
        console.log("internal server error ina  verifyLogin file",error)
    res.status(500).json({message:"internal server error ina  verifyLogin file",error})
    }
}

module.exports=CheckLogin