let database=require("../../Databases/ProductsDatabase");

let GetProduct=async(req,res)=>{
    try{
    let Products=await database.find({Products_Availability:"available"}).sort({createdAt:-1}).sort({updatedAt:-1})
console.log(Products)
return res.status(200).json({message:"products fetch successfully bro",Products,product:Products.length})
}
catch(error){
    console.log("some thing went wrong in a getproducts",error)
    return res.status(500).json({message:"internal error in a get producs",error})
}
}
module.exports=GetProduct;