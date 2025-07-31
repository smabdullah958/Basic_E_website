let LogOutAuth=async(req,res)=>{
    try{
        res.clearCookie("token",
            { path: "/", httpOnly: true, sameSite: "Lax",  secure: false // true in production
 }
        );
        console.log("logout successfully bro ")
        res.status(200).json({message:"logout successfully bro",UserRole:null})
    }
    catch(error){
        console.log("internal error ina  logout bro ",error)
        return res.status(500).json({message:"internsal ierrro n a logout bro "})
    }
}
module.exports=LogOutAuth