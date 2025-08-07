let database=require("../../Databases/ProductsDatabase");

let FindByMultipleFields=async(req,res)=>{
    try{
        let {ProductName,Price,Category}=req.query
        let SearchProduct={};
        if(ProductName){
            SearchProduct.ProductName={$regex:ProductName}
    } 

    if(Category){
        // Category is come froam a frontend and category is a mongodb field name 
            SearchProduct.category=Category
    } 
//show only product who are available 
    SearchProduct.Products_Availability="available"
        let findClient=await database.find(SearchProduct)
        
        if (Price) {
      if (Price.includes("-")) {
        let [min, max] = Price.split("-").map(p => Number(p.trim()));
        findClient = findClient.filter(p => {
          let price = Number(p.price);
          return price >= min && price <= max;
        });
      } else {
        let priceVal = Number(Price.trim());
        findClient = findClient.filter(p => {
          let price = Number(p.price);
          return price >= priceVal;
        });
      }
    }


        if(findClient.length===0){
            return res.status(200).json({message:"product is not available",findClient})
        }
        console.log(findClient)
        return res.status(200).json({message:"product is find successfully",findClient})
    }
    catch(error){
        console.log("internal error ina  fields",error);
        return res.status(500).json({message:"internal erro bro in a find by fields",error})
    }
}

module.exports=FindByMultipleFields