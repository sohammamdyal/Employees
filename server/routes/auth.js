const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

router.post("/register", async(req,res) => {
    const hash = await bcrypt.hash(req.body.password, 10);
    const user = new User({email : req.body.email, password : hash});
    await user.save();
    res.json({token: jwt.sign({id: user._id}, process.env.JWT_SECRET)});
});


router.post("/login", async(req,res) => {
    const user = await User.findOne({email: req.body.email});
    if(!user) return res.json({msg:"User not found"});

    const ok = await bcrypt.compare(req.body.password, user.password);
    if(!ok) return res.json({msg:"wrong passwor"});

    res.json({token: jwt.sign({id : user._id}, process.env.JWT_SECRET)});
});





module.exports = router;