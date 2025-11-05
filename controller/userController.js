import User from "../models/userModels.js";

export const createUser=async(req,res)=>{

try{
 const user=await User.create(req.body) 
 res.status(201).json(user)

} catch(error){
  res.status(400).json({message:error.message})
}

}

// Read All user

export const getUser=async(req,res)=>{
    try{
     const users = await User.find()
     res.json(users)

    }catch(error){
       res.status(400).json({message:error.message}) 
    }
}

// Get user by id

export const getUserById=async(req,res)=>{
    try{
     const userss=await User.findById(req.params.id)
     if(!userss) return res.status(400).json({message:"User not Found"})
        res.json(userss)
     

    }catch(error){
       res.status(400).json({message:error.message}) 
    }
}

// Update the user

export const updateUser=async(req,res)=>{
    try{
      const usersss= await User.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true})
      if(!usersss) return res.status(400).json({message:"User is not Found"})
        res.json(usersss)
      }catch(error){
       res.status(400).json({message:error.message}) 
    }
}

// Delete the user

export const deleteUser=async(req,res)=>{
    try{
      const userssss= await User.findByIdAndDelete(req.params.id) 
       if(!userssss) return res.status(400).json({message:"User is not Found"})
        res.json({message:"User deleted successfully"})

      }catch(error){
       res.status(400).json({message:error.message}) 
    }
}




