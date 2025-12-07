import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },
  contact: {
    type: Number,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  specialization: {
    type: String,
    required: true
  },
  qualification: {
    type: String
  },
  experience: {
    type: Number
  },
  availability: [
    {
      day: String,
      timeSlots: [String] // e.g., ["10:00 AM - 12:00 PM", "5:00 PM - 7:00 PM"]
    }
  ],
  rating: {
    type: Number,
    default: 0
  }
})



const DoctorModel = mongoose.model("Doctor", doctorSchema);

export default DoctorModel;