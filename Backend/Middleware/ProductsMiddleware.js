let {body} =require("express-validator");
let Prodcut_Validation=[
    
    body("ProductName").notEmpty().withMessage("product name is required"),
    body("description").notEmpty().withMessage("description is require").isLength({max:4000})
    .withMessage("maximum length is 4000"),
        body("category").notEmpty().withMessage("catergroy is require").
    isIn(["watches","mobile and accessories","electronics","garments","foot wears"]),
   body("Stock").notEmpty().matches(/^[0-9]+$/).isLength({min:1}).withMessage("stock is in number"),
    body("price").notEmpty().matches(/^[0-9]+$/).isLength({min:1}).withMessage("price is need"),

    body("Products_Availability").notEmpty().withMessage("products availablility is require ")
    .isIn(["available","Coming Soon"])

]

module.exports = Prodcut_Validation