const mongoose = require("mongoose");

//create the structure or schema of our collection
const musicSchema = new mongoose.Schema({
    uri:{
       type:String,
       required:true
    },
    title:{
       type:String,
       required:true
    },
    artist:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'users',
        required:true
    }
});

//create the collection
const musicModel=mongoose.model('music',musicSchema)

module.exports=musicModel;
