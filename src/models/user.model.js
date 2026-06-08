//model => schema(structure),model(collection),save(actual data)

const mongoose=require("mongoose");

//create the schema
const userSchema=new mongoose.Schema({

     username:{
        type:String,
        required:true,
        unique:true
     },
     email:{
        type:String,
        required:true
     },
     password:{
        type:String,
        required:true
     },
     role:{
        type:String,
        enum:['user','artist'],
        default:'user'
     }
})

//create the model for collection
const userModel=mongoose.model('users',userSchema);

//export the create model
module.exports=userModel;