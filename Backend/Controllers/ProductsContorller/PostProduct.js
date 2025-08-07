let {validationResult }=require("express-validator")
let database=require("../../Databases/ProductsDatabase");

let PostData=async(req,res)=>{
    try{
 
        //check validation for a image
        //store only files 
        let images=req.file.filename;
console.log(images)
    let {ProductName,description,price,category,Stock,Products_Availability,Coming_In}=req.body
    if(!ProductName||!images.length||!description||!price||!category||!Stock||!Products_Availability){
        return res.status(400).json({Message:"All Fields are mandatory"})
    }

    let error=validationResult(req);

    if(!error.isEmpty()){
        return res.status(405).json({message:"product validaion error ",error:error.array()})
    }

let data= new database({
 ProductName,
    image:images, //save all teh images if multiple than it also store it,
  description,
  price,
  category,
  Stock,
  Products_Availability,
  Coming_In 
    })

    console.log(images)

    let result=await data.save()
    console.log(result)
    return res.status(200).json({message:"successfully data is uploaded",result})
    
    
}
catch(error){
    console.log("internal error bor ",error)
    return res.status(500).json({message:'internal error bro',error})
}
}
module.exports=PostData