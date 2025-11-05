import mongoose from "mongoose";


const connectDB= async()=>{
    try{
       await mongoose.connect("mongodb+srv://pmanishpandey3:manish8840@cluster0.zqzs9j7.mongodb.net/?appName=Cluster0")
       console.log("DB is connected");
     } catch(error){
      
    }
}



export default connectDB;
