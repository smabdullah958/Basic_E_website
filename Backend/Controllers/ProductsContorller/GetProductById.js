let database=require("../../Databases/ProductsDatabase");
let GetProductById=async(req,res)=>{
    try{
        let {_id}=req.params
        let finddata=await database.findOne({_id});
        if(!finddata){
            return res.status(400).json({message:"invalid id",finddata})
        }
        console.log(finddata)
        return res.status(200).json({message:"data is found",finddata})
    }
    catch(error){
        console.log("internal error in a get product by id",error)
        return res.status(500).json({message:"internal error in a get product by id"},error)
    }
}
module.exports=GetProductById