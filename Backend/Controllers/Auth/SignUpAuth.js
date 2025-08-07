let jwt=require("jsonwebtoken")
require("dotenv").config({path:"./Controllers/Auth/SignUpAuth.js"}) 
console.log(process.env.Password)
let bcrypt=require("bcryptjs")
let { validationResult }=require("express-validator");
let database=require("../../Databases/UserDatabase");

let SignUpAuth=async(req,res)=>{
    try{
//check for a missing fields
        let {Name,Email,Password,Role,Gender}=req.body;
    if(!Name||!Email||!Password||!Role||!Gender){
        return res.status(400).json({message:"all fields are mandatory"})
    }
    //for validation through a express validator
    let error=validationResult(req);
    if(!error.isEmpty()){
        return res.status(401).json({message:"validation error bro",error:error.array()})
    }

    //check if email is exist
    let checkEmail=await database.findOne({Email});
    if(checkEmail){
        return res.status(400).json({message:"Email is already exist",checkunique:true})
    }

    //now salt
   let salt=await  bcrypt.genSalt(10);
   console.log(salt);
   //hash password
    let hashPassword=await bcrypt.hash(Password,salt);
    console.log(hashPassword);

    let result=new database({
        Name,
        Email,
        Password:hashPassword,
        Role,
        Gender
    })

    //create JWT token
    let token=jwt.sign({Email,
        UserRole:Role
     },process.env.Password,{
        expiresIn:"7d"
    }  )
console.log(token)
//send token in a cookie

res.cookie("token",token,
    {
        httpOnly: true,
        secure: false, 
    sameSite: "Lax",       // ✅ "Lax" works well on local project
          maxAge: 7 * 24 * 60 * 60 * 1000
    }
)

   display= await result.save()
    console.log(display)
    
    return res.status(200).json({message:"user is created",display,UserRole:display.Role})
}
catch(error){
    console.log("internal error bro ina  SignUpfile",error);
    return res.staus(500).json({message:"internal error in a SignUpfile bro",error})
}
}
module.exports=SignUpAuth