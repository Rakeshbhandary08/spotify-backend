
const jwt = require("jsonwebtoken");
const userModel=require("../models/user.model")



async function registerUser(req,res){
     const {username,email,password,role}=req.body; //object destructure

     const isUserAlreadyExists=await userModel.findOne({
         $or:[
            {username},
            {email}
         ]
     })

     if(isUserAlreadyExists){
        return res.status(400).json({message:"User already exists"})
     }

     const user=await userModel.create({
        username,
        email,
        password,
        role
     })

     const token=jwt.sign({id:user.id,role:user.role},process.env.JWT_SECRET)

     res.cookie('Token',token)

     res.statue(201).json({
        message:"User registerd successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
            role:user.role
        }
     })
}

