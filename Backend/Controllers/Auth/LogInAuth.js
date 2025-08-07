let bcrypt=require("bcryptjs")
let jwt=require("jsonwebtoken")
let Database=require("../../Databases/UserDatabase");
require("dotenv").config({path:"../../.env"}) 
console.log(process.env.Password,"login for")
let LogInAuth=async(req,res)=>{
    try{
    let {Email,Password}=req.body;
    console.log(Email,Password)
    if(!Email||!Password){
        return res.status(400).json({message:"all fields are mandatory",})
    }
    //check email in a database
    let ExistUser=await Database.findOne({Email});
    if(!ExistUser){
        return res.status(401).json({message:"user not found"})
    }
    //compare hash and simple password if not match than show error
    let MatchPassword=await bcrypt.compare(Password,ExistUser.Password)
    if(!MatchPassword){
        return res.status(402).json({message:"Password is incorrect"})
    }
//geneate token
let token=jwt.sign({Email,
    UserRole:ExistUser.Role
},process.env.Password,{
    expiresIn:"7d"
})    

//send token to a frontend or cookie
res.cookie("token",token,{
      httpOnly: true,
  secure: false, 
    sameSite: "Lax",       // ✅ "Lax" works well on local project
          maxAge: 7 * 24 * 60 * 60 * 1000
    })

    console.log(MatchPassword,token)
      
// for production level bro 
//     res.cookie("token", token, {
//   httpOnly: true,
//   secure: true,
//   sameSite: "None",
//   maxAge: 7 * 24 * 60 * 60 * 1000,
// });ss
console.log(ExistUser.Role)
    return res.status(200).json({message:"Login SuccessFully",token,
        UserRole:ExistUser.Role})
    }
    catch(error){
        console.log('error ina  loginAuth',LogInAuth)
        return res.status(500).json({message:"internal error in a loginauth",error})
    }
}
module.exports=LogInAuth