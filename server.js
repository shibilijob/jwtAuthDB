import express from "express";
import dotenv from "dotenv"
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
import userRouts from './routs/userRouts.js'

const app = express()

dotenv.config()
connectDB();

app.use(express.json())
app.use(cookieParser())
app.use('/admin',userRouts)
app.use('/uploads', express.static('uploads'))



// // check api
// app.get('/', (req, res) => {
//     res.json({message:"apI WIii"})
// })

const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`server started ${PORT}`);
})