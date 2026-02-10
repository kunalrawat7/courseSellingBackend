// dotenv
const dotenv = require("dotenv").config();
const express = require("express");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const {userRouter} = require("./routes2/user2");
const {courseRouter} = require("./routes2/course2");
const {adminRouter} = require("./routes2/admin2")

const app = express();
const port = 3000;
app.use(express.json());
app.use("/api/v1/user",userRouter);
app.use("/api/v1/course",courseRouter);
app.use("/api/v1/admin",adminRouter);

async function main(){
    // Question = figure out dotenv to store the strings
    console.log(process.env.CONNECTION_STRING)
    await mongoose.connect(process.env.CONNECTION_STRING);
    // Backend only start after the database is connected
    app.listen(port,()=>{
    console.log(`Listening on port ${port}`);
});
}

main()
