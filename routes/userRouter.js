import express from 'express'
import { createUser, deleteUser, getUser, getUserById, updateUser } from '../controller/userController.js'

const route=express.Router()
route.post('/',createUser )
route.get("/",getUser)
route.get('/:id',getUserById)
route.put('/:id',updateUser)
route.delete('/:id',deleteUser)

export default route