import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  brand: {
    type: String,
    required: false
  },
  dosageForm: {
    type: String, // e.g. Tablet, Syrup, Injection
    required: false
  },
  strength: {
    type: String, // e.g. 500mg, 10ml
    required: false
  },
  quantity: {
    type: Number,
    default: 0
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  },
  pharmacy: {
    type:String,
  }
});
const medicineModel = mongoose.model('medicine',medicineSchema);
export default medicineModel;
