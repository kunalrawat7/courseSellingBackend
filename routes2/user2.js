// const express = require("express");
// const Router = express.Router;

const {Router} = require("express");
const userRouter = Router();
const {userModel, purchaseModel,courseModel} = require("../db");
const jwt = require('jsonwebtoken');
const {JWT_user_secret} = require('../config');
const {userMiddleware} = require('../middleware/user');

userRouter.post("/signup",async (req,res)=>{
    const {email,password,firstName,lastName} = req.body;
    await userModel.create({
        email,
        password,
        firstName,
        lastName
    })
    res.json({
        message: "signup endpoint"
    })
});

userRouter.post("/signin",async (req,res)=>{
    const {email,password} = req.body;
    // userModel.find returns an empty array while findOne returns true or false.Therefore use findOne in this case.
    const user = await userModel.findOne({
        email,
        password
    });
    if(user){
        const token = jwt.sign({id: user._id},JWT_user_secret);
        res.json({
            token
        })
    }else{
        res.status(403).json({
            message: "Incorrect credentials"
        })
    }

});

userRouter.get("/purchases",userMiddleware,async (req,res)=>{
    const userId = req.userId;

    const purchases = await purchaseModel.find({
        userId
    });

    const courseData = await courseModel.find({
        _id: {$in: purchases.map(x => x.courseId)}
    })
    res.json({
        purchases,
        courseData
    })
});



module.exports = {
    userRouter: userRouter
}