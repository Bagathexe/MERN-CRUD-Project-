import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import route from "./routes/userRoute.js";

dotenv.config();

const app = express();

app.use(bodyParser.json());
app.use("/api/user",route);

const PORT= process.env.PORT || 5000;
const MONGOURL=process.env.MONGO_URL || "mongodb://localhost:27017/crud-db";

mongoose.connect(MONGOURL).then(()=>{
    console.log("DATABASE CONNECTED SUCESSFULLY");
    app.listen(PORT,()=>{
        console.log(`SERVER IS RUNNING ON PORT ${PORT}`); 
    })
}).catch((err)=>{console.log(err)})

