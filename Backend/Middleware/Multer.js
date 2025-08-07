let multer=require("multer");
let path=require("path");

let storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,path.resolve(__dirname,"../PostImages"))
    },
    filename:function(req,file,cb){
        let UniqueName=Date.now()+"-"+file.originalname
        cb(null,file.fieldname+"-"+UniqueName)
    }
})

let FileFilter=(req,file,cb)=>{
    let FileType=["image/jpg","image/jpeg","image/png","image/webp"];
    if(!FileType.includes(file.mimetype)){
        return cb(new Error("invalid file type only jpg,png and webp is allowed"),false)
    }
    cb(null,true)
}

let UploadImage=multer({
storage,
fileFilter:FileFilter,
limits:{
    fileSize:500*1024 //files size is a 500 kb
}    
})

module.exports=UploadImage