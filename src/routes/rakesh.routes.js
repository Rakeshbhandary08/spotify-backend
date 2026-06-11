const express=require("express");
const rakeshController = require("../controllers/rakesh.controller");

const router=express.Router();

router.post("/posting",rakeshController);

module.exports=router;

