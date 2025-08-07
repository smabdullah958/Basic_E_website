let mongoose=require("mongoose");
 
mongoose.connect("mongodb://127.0.0.1:27017/ProductMangmentSystem");

let Sch= new mongoose.Schema({
    
    ProductName:{
        type:String,
        required:true
    },
    image:{
         type:String,
          required:true
         //  require:true
     },
    description:{
        type:String,
        max:4000,
        required:true
    },
    price:{
        type:String,
        match:[/^[0-9]+$/],
        required:true
    },
    category:{
        type:String,
        require:true,
        enum:["watches","mobile and accessories","electronics","garments","foot wears"],
        required:true
    },
    Stock:{
           type:String,
        match:[/^[0-9]+$/],
        required:true
    },
    Products_Availability:{
        type:String,
        enum:["available","Coming Soon"],
        required:true,
    },
    //to describe date bro like coming in 4 days
    Coming_In:{
        type:Date
    }},
{
    timestamps:true
}
)

let Model=mongoose.model("Posts",Sch)
module.exports=Model