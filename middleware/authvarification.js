import jwt from 'jsonwebtoken';
import Admin from '../model/Admin.js';

const protect = async(req,res,next)=>{
    const token = req.cookies.jwt;
    if(!token){
        return res.status(401).json({message:"not aouthrised, No token"})
    }
    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const admin= await Admin.findById(decoded.id).select('-password')
        if(!admin){
            return res.status(401).json({message:"andmin not found"})
        }
        req.admin=admin;
        next()
    } catch (error) {
        return res.status(401).json({message:"Not authorized, token failed"})
    }
}
export default protect;