
const jwt = require("jsonwebtoken");
const userModel=require("../models/user.model")
const bcrypt=require("bcrypt")


async function registerUser(req,res){

     const {username,email,password,role}=req.body; //object destructure

     const isUserAlreadyExists=await userModel.findOne({
         $or:[
            {username},
            {email}
         ]
     })

     if(isUserAlreadyExists){
        return res.status(202).json({message:"User already exists"})
     }

     const hash=await bcrypt.hash(password,10)

     const user=await userModel.create({
        username,
        email,
        password:hash,
        role
     })

     const token=jwt.sign({id:user.id,role:user.role},process.env.JWT_SECRET)

     res.cookie('Token',token)

     res.status(201).json({
        message:"User registerd successfully",
        user:{
            iddd:user._id,
            usernameee:user.username,
            emailll:user.email,
            roleee:user.role
        },
        
        
     })
}

async function loginUser(req,res){
    const {username,email,password}=req.body;

    const user=await userModel.findOne({
        $or:[
            {username},{email}
        ]
    })

    if(!user){
        return res.status(401).json({message:"Invalid Credentials"})
    }
}

module.exports = {
    authController: {
        registerUser,
         loginUser,
        // logoutUser
    }
}

