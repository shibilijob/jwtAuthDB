import Admin from "../model/Admin.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";
import User from "../model/user.js";

// registration
const registerAdmin = async(req,res)=>{
    const {email,password} = req.body;

    if(!email || !password){
        return res.status(400).json({message:'fill all fields'})
    }

    const adminExist = await Admin.findOne({email})
    if(adminExist){
        return res.status(400).json({ message: "Admin already exists" });

    }
    const salt =await bcrypt.genSalt(10)
    const hashedPassword =await bcrypt.hash(password,salt)

    const newAdmin = new Admin({email,password:hashedPassword})
    await newAdmin.save()

    generateToken(res,newAdmin._id)
    return res.status(201).json({_id:newAdmin._id,email:newAdmin.email,message:"new Admin created"})
}
// login 
const loginAdmin = async(req,res)=>{
    const {email,password}=req.body;

    const admin =await Admin.findOne({email})
    if(admin && (await bcrypt.compare(password,admin.password))){
    generateToken(res,admin._id);
        return res.status(200).json({_id:admin._id,email:admin.email,message:"Login successfull"})
    }
    return res.status(400).json({message:'invalid credentials'})
}

// user creation
const createUser = async(req,res)=>{
    const user = await User.create({
        name:req.body.name,
        email:req.body.email,
        photo:req.file?.path
    })
    res.json(user);

}
// show all users
const showUsers = async(req,res)=>{
    const allUsers = await User.find()
    if(!allUsers){
        return res.json({message:"No Users created"})
    }
    res.json(allUsers)
}

// find a user by id
const findUserById = async(req,res)=>{
    try {
        const user = await User.findById(req.params.id)
        if(!user){
            return res.status(401).json({message:"user not found"})
        }
        res.json(user)
    } catch (error) {
        res.status(500).json({message:"server error",error:error.message})
    }
}

// update a user
const updateUser = async(req,res)=>{
    try {
        const {name,email} = req.body;
        const updatedData = {name,email}

        if(req.file){
            updatedData.photo = req.file.path;
        }

        const user =await User.findByIdAndUpdate(req.params.id,updatedData,{new:true});
        if(!user){
            return res.status(401).json({message:"user not found"})
        }
        res.json(user)
    } catch (error) {
        res.status(500).json({message:"server error",error:error.message})
    }
}

// delete user
const deleteUser = async(req,res)=>{
    try {
        const user =await User.findByIdAndDelete(req.params.id)
        if(!user){
            return res.status(401).json({message:"user not found"})
        }
        res.json({message:"user Deleted successfully"})
    } catch (error) {
        res.status(500).json({message:"server Error", error:error.message})
    }
}

export {registerAdmin,loginAdmin,createUser,showUsers,findUserById,updateUser,deleteUser};