const rakeshModel = require("../models/rakesh.model");


//main function that has logic of our code
async function rakeshController(req,res){
    try{
     const {name,age}=req.body;

     let user =await rakeshModel.findOne({
        $and:[
            {name},{age}
        ]
     })

     if(user){
        return res.status(400).json({message:"Data already exists"})
     }

     const data=await rakeshModel.create({
        name,age
     })

     return res.status(200).json({
        message:"User generated succcessfully to the Database",
        Details:{
            name:data.name,
            age:data.age
        }
     })
    }
    catch(err){
        console.log(err)
        return res.status(400).json({
            err
        })
    }





}

module.exports=rakeshController;