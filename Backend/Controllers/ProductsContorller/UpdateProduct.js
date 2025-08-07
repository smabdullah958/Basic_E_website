let {validationResult }=require("express-validator")
let database=require("../../Databases/ProductsDatabase");

let UpdateProduct=async(req,res)=>{
    try{

            
    let error=validationResult(req);

    if(!error.isEmpty()){
        return res.status(405).json({message:"product validaion error ",error:error.array()})
    }

        let {_id}=req.params;
        console.log(req.params)
            if(!_id){
                return res.status(400).json({message:"id not valid"})
            }

        //check validation for a image
        //store only files 
        let images=req.file.filename;
console.log(images)
    let {ProductName,description,price,category,Stock,Products_Availability,Coming_In}=req.body

    if(!ProductName||!images||!description||!price||!category||!Stock||!Products_Availability){
        return res.status(400).json({Message:"All Fields are mandatory"})
    }


    let NewProduct=await database.findOneAndUpdate({_id:_id},{
        $set:{ProductName,
    image:images, //save all teh images if multiple than it also store it,
  description,
  price,
  category,
  Stock,
  Products_Availability,
  Coming_In }},{
    new:true
  })

    console.log(NewProduct)
    return res.status(200).json({message:"product  updated successfully",NewProduct})
}
catch(error){
    console.log("internal error bor ",error)
    return res.status(500).json({message:'internal error bro',error})
}
}
module.exports=UpdateProduct