const express=require("express");
const { authController,loginUser } = require("../controllers/auth.controller");
//route => http method,/route url,controller function


const router=express.Router();

router.post("/register",authController.registerUser)
router.post('/login',authController.loginUser)
router.post('/logout',authController.logoutUser)



module.exports=router;