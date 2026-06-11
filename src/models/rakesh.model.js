let mongoose=require('mongoose');

let rakeshSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    }
});

//create a collection with that schema
const rakeshModel=mongoose.model('rakesh',rakeshSchema);

module.exports=rakeshModel;

