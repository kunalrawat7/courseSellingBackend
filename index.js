const express = require("express");
const jwt = require("jsonwebtoken");
const {createUserRoutes} = require("./routes/user");
const {createCourseRoutes} = require("./routes/course");
const app = express();
const port = 3000;

createUserRoutes(app);

createCourseRoutes(app);


app.listen(port,()=>{
    console.log(`Listening on port ${port}`);
});