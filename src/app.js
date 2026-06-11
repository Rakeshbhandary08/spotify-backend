const cookieParser = require("cookie-parser"); //to read cookie
const express=require("express");

const userRoute=require("./routes/auth.routes")
const musicRoute=require("./routes/music.routes")
const rakeshRoute=require("./routes/rakesh.routes")

const app=express();
app.use(express.json()); //middleware used to parse json data in js object

app.use(cookieParser()); //used to read the cookie


app.use("/api/users",userRoute)

//music route
app.use("/api/music",musicRoute)
app.use("/rakesh",rakeshRoute)
module.exports=app;





