let {body}=require("express-validator")


let validation=[
    body("Name").notEmpty().withMessage("Name is required"),
    body("Email").isEmail().notEmpty().withMessage("Valid email is required"),
    body("Password").notEmpty().isLength({min:5}).withMessage("Email is required"),
    body("Role").default("User").isIn(["User", "Admin"]).withMessage("Role is required"),
        body("Gender").isIn(["Female", "Male"]).withMessage("Gender is required")
]
module.exports=validation;