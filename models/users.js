
import mongoose from "mongoose";


const UserSchema = new mongoose.Schema({
  name:{
    type:String,
    required :true,
  },
  password:{
    type:String,
    required: true
  },
  contact:{
    type:Number,
    required:true,
  },
  Village:{
    type : String,
    required:true,
  },
  FatherName:{
    type:String,
    required:true,
  }

});

const UserModel = mongoose.model('users',UserSchema);
export default UserModel;
