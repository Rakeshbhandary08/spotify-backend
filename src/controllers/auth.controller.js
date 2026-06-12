const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");

async function registerUser(req, res) {
  const { username, email, password, role } = req.body; //object destructure

  const isUserAlreadyExists = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserAlreadyExists) {
    return res.status(202).json({ message: "User already exists" });
  }

  const hash = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    username,
    email,
    password: hash,
    role,
  });

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
  );

  res.cookie("Token", token);

  res.status(201).json({
    message: "User registerd successfully",
    user: {
      iddd: user._id,
      usernameee: user.username,
      emailll: user.email,
      roleee: user.role,
    },
  });
}

async function loginUser(req, res) {
  try {
    const { username, email, password } = req.body;

    const user = await userModel.findOne({
      $or: [{ username }, { email }],
    });

    if (!user) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Incorrect Password" });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.cookie("Token", token);

    return res.status(200).json({
      message: "User Logged in successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

async function logoutUser(req,res){
    try{
    const token=req.cookies.Token
    if(!token){
       return res.status(400).json({message:"You are already logout"})
    }

    res.clearCookie('Token')
    return res.status(200).json({message:"User logout successfully"})
  }
catch(err){
    return res.status(400).json({message:err.message})
}
}

module.exports = {
  authController: {
    registerUser,
    loginUser,
    logoutUser
  },
};
