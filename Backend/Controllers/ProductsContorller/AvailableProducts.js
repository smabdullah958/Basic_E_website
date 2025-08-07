let database=require("../../Databases/ProductsDatabase");

let AvailableProduct=async(req,res)=>{
    try{
    let AvailableProduct=await database.find({Products_Availability:"available"})
    .limit(5)
    .sort({createdAt:-1})
 
console.log(AvailableProduct)
return res.status(200).json({message:"products fetch successfully bro",AvailableProduct,totallength:AvailableProduct.length})
}
catch(error){
    console.log("some thing went wrong in a getproducts",error)
    return res.status(500).json({message:"internal error in a get producs",error})
}
}
module.exports=AvailableProduct;