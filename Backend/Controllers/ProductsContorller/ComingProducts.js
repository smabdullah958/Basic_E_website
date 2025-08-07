let database=require("../../Databases/ProductsDatabase");

let ComingSoonProduct=async(req,res)=>{
    try{
    let Product=await database.find({Products_Availability:"Coming Soon"}) 
      .limit(10)
    .sort({createdAt:-1})
 
console.log(Product)
return res.status(200).json({message:"products fetch successfully bro",Product,totallength:Product.length})
}
catch(error){
    console.log("some thing went wrong in a getproducts",error)
    return res.status(500).json({message:"internal error in a get producs",error})
}
}
module.exports=ComingSoonProduct;