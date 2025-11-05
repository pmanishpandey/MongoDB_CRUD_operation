import express from "express";

import connectDB from "./config/db.js";
import route from "./routes/userRouter.js";




const app=express();
app.use(express.json())
connectDB();
app.use('/api/user',route)
app.get('/',(req,res)=>{
  res.send("Mongoose API are Running")
})

app.listen(3000,()=>{
  console.log("Server is running from 3000")
})