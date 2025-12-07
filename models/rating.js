import mongoose from "mongoose";

const ratingSchema = new mongoose.Schema({
  qualityOfCall: {
    type:String,
    required: true,
  },
  qualityOfDoctor: {

    type:String,
    required: true,
  },
  satisfactionWithDoctor: {
type:String,
    required: true,
  },
  aiSymptomChecker: {
type:String,
    required: true,
  },
  qualityOfMedicine: {
type:String,
    required: true,
  },
  pharmacyRating: {
type:String,
    required: true,
  },
  comment:{
    type:String
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

const RatingModel = mongoose.model("Rating", ratingSchema);

export default RatingModel;
