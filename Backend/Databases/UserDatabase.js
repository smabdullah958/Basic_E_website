let mongoose=require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/ProductMangmentSystem");

let Schema=new mongoose.Schema({
    Name:{
        type:String,
        require:true
    },
    Email:{
        type:String,
        require:true,
        unique:true
    },
    Password:{
        type:String,
        require:true,
        minlength:[5,"minimum 5 character is required"]
    },
    Gender:{
        type:String,
        enum:["Male","Female"],
        require:true
    },
    Role:{
        type:String,
        enum:["User","Admin"],
        require:true
    }
})
let model= mongoose.model("UserCollection",Schema);
console.log("server si runnding ",)
module.exports=model