let database=require("../../Databases/ProductsDatabase");

let DeleteFunction=async(req,res)=>{
    try{
        let {_id}=req.query;
        if(!_id){
            return res.status(400).json({message:"plz enter id"})
        }
        let result=await database.findOneAndDelete({_id:_id});
        if(!result){
            return res.status(400).json({message:"id is not valid"})
        }
        console.log("product is deleted",result);
        return res.status(200).json({message:"product is succesfully deleted",result})
    }
    catch(error){
        console.log('error in a delete product file',error)
        return res.status(500).json({message:"internal error",error})
    }
}
module.exports = DeleteFunction