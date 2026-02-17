import mongoose from "mongoose";

const adminSchema = mongoose.Schema(
    {
        email:{type:String, required: true, unique: true},
        password:{type:String, required: true},
        roll:{type:String, default:'admin'}
    }
)

// hash password befor run
// adminSchema.pre('save', async function(next){
//     if(!this.isModified('password')) return next();
//     this.password = await bcrypt.hash(this.password,10);
//     next()
// })

// compare password
// adminSchema.methods.matchPassword = function(enteredPassword) {
//     return bcrypt.compare(enteredPassword,this.password)
// }

const Admin = mongoose.model('Admin',adminSchema)
export default Admin;