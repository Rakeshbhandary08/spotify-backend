const cookieParser = require("cookie-parser");
const express=require("express");

const app=express();
app.use(express.json()); //middleware used to parse json data in js object
app.use(cookieParser()); //used to read the cookie


module.exports=app;





