const cookieParser = require("cookie-parser"); //to read cookie
const express=require("express");

const userRoute=require("./routes/auth.routes")

const app=express();
app.use(express.json()); //middleware used to parse json data in js object

app.use(cookieParser()); //used to read the cookie


app.use("/api/users",userRoute)

module.exports=app;





