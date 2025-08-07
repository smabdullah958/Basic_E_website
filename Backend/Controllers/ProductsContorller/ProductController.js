
let express=require("express");

let Controller=express.Router();


let AddProducts=require("./PostProduct");
const GetProduct = require("./GetProduct");
let GetProductById=require("./GetProductById")
let FindByMultipleFields=require("./FindByMultipleFields")
let ProductMiddleware=require("../../Middleware/ProductsMiddleware")
let UploadImage=require("../../Middleware/Multer")
let ComingSoonProduct=require("./ComingProducts")
let AvailableProduct=require("./AvailableProducts")
let DeleteFunction=require("./DeleteProducts")
let UpdateProduct=require("./UpdateProduct")

Controller.post("/add-product",UploadImage.single("image"),ProductMiddleware,AddProducts)
Controller.put(`/UpdateProduct/:_id`,UploadImage.single("image"),ProductMiddleware,UpdateProduct)

Controller.get("/get-products",GetProduct)
Controller.get(`/get-products/:_id`,GetProductById)
Controller.get("/FindByAnyFields",FindByMultipleFields);
Controller.get("/ComingSoon",ComingSoonProduct)
Controller.get("/Available",AvailableProduct)
Controller.delete("/DeleteProduct/",DeleteFunction)

module.exports=Controller
