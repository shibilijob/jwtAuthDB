import express from "express";
import protect from "../middleware/authvarification.js";
import upload from "../middleware/uplod.js";
import { registerAdmin,loginAdmin,createUser,showUsers,findUserById,updateUser,deleteUser } from "../controller/adminController.js";

const router = express.Router()

router.post('/register',registerAdmin)
router.post('/login',loginAdmin)
router.post('/user',protect,upload.single('photo'),createUser)
router.get('/allUsers',protect,showUsers)
router.get('/user/:id',protect,findUserById)
router.put('/user/:id',protect,updateUser)
router.delete('/user/:id',protect,deleteUser)

export default router;