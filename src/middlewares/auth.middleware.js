const jwt = require("jsonwebtoken");

//middleware has 3 argumes req,res and next
async function authArtist(req, res, next) {
  try {
    const token = req.cookies.Token;

    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user=decoded;
    
    if (decoded.role !== "artist") {
      return res
        .status(403)
        .json({ message: "You don't have access to create a music" });
    }

    next();
  } catch (err) {
    console.log(err);
    return res.status(401).json({ message: "Unauthorized" });
  }
}

async function authUser(req,res,next){
  try{
  const token=req.cookies.Token;

  if(!token){
    return res.status(401).json({message:"Unauthorised"})
  }
  const decoded=jwt.verify(token,process.env.JWT_SECRET)
  if(!decoded){
    return res.status(403).json({message:"Forbidden"})
  }
  next()
}
catch(err){

  return res.status(404).json({Error:err})
}
}

module.exports = { authArtist ,authUser};
