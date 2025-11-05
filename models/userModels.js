import mongoose from "mongoose";



const userScheme= new mongoose.Schema({
    name: String,
    age: Number,
    email: String,
    createdAt:{
        type: Date,
        default:Date.now
        
    }

})

const User=mongoose.model("User",userScheme)


export default User;