import mongoose from "mongoose";

const pharmacySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  village: {
    type: String,
    required: true
  },
  contact: {
    type: Number,
    required: true
  },
  password:{
    type :String,
  },
  registrationCode:{
    type:String,
  },
  
});



const PharmacyModel = mongoose.model('pharmacy',pharmacySchema);
export default PharmacyModel;


