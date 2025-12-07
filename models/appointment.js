import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  appointmentDate: {
    type: Date,
    required: true
  },
  timeSlot: {
    type: String,
    required: true
  },
  Department:{
    type:String
  },
  reason: {
    type: String
  },
  videoCallLink: {
    type: String
  },
  status: {
    type: String,
    enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
    default: "Pending"
  },
  meetingStatus: {
    type: String,
    enum: ["Scheduled", "Ongoing", "Ended"],
    default: "Scheduled"
  }
}, { timestamps: true }); 

const AppointmentModel = mongoose.model("Appointment", appointmentSchema);

export default AppointmentModel;