import UserModel from "../models/users.js";
import PharmacyModel from "../models/pharmacy.js";
import medicineModel from "../models/medicine.js";
import DoctorModel from "../models/Doctor.js";
import AppointmentModel from "../models/appointment.js";
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import jwt from "jsonwebtoken";
import crypto from "crypto";
import RatingModel from "../models/rating.js";
dotenv.config();





function generatePharmacyCode() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}










export const UserSignup = async(req,res) =>{

    try{
        const { name,password,FatherName,Village,contact }   = req.body;
        const user = await UserModel.findOne({contact});
        if(user){
            return res.status(200)
               .json({message:'User already exist, you can login',success:false});

        }

        const userModel = new UserModel({
            name,
            password,
            Village,
            FatherName,
            contact
        });
        userModel.password = await bcrypt.hash(password,10);
        await userModel.save();
        res.status(201)
            .json({message : "signup successfull",
                success:true,
                data: userModel
            })
            
    } catch (err){

        res.status(500)
          .json({
               message:"Internal Server error please try again after some time",
               success: false
          })
    }

}



export const UserLogin = async(req,res) =>{

    try{
        const { contact,password  }  = req.body;
        const user = await UserModel.findOne({contact});
        const errMsg = 'User does not exist or password is wrong';
        if(!user){
            return res.status(200)
               .json({message:errMsg,success:false});

        }
        

        const isPassEqual = await bcrypt.compare(password,user.password);
        if(!isPassEqual){
            return res.status(200)
               .json({message:errMsg,success:false});
        }

        const jwtToken =  jwt.sign(
            {contact:user.contact,village:user.Village},
            process.env.JWT_SECRET,
            { expiresIn : '20m'}
        ) 

        res.status(200)
            .json({message : "login successfull",
                success:true,
                token:jwtToken,
                name:user.name,
            })

    } catch (err){

        res.status(500)
          .json({
               message:"Internal Server error please try again after some time",
               success: false
          })
    }
}

export const DoctorSignup = async(req,res) =>{

    try{
        const {name,contact,password,specialization,availability,qualification,experience,rating }   = req.body;
        const doctor = await DoctorModel.findOne({contact});
        if(doctor){
            return res.status(200)
               .json({message:'User already exist, you can login',success:false});

        }

        const doctorModel = new DoctorModel({

          name,contact,password,specialization,availability,qualification,experience,rating

        });
        doctorModel.password = await bcrypt.hash(password,10);
        await doctorModel.save();
        res.status(201)
            .json({message : "signup successfull",
                success:true,
                data: doctorModel
            })
            
    } catch (err){

        res.status(500)
          .json({
               message:"Internal Server error please try again after some time",
               success: false
          })
    }

}



export const DoctorLogin = async(req,res) =>{

    try{
        const { contact,password  }  = req.body;
        const doctor = await DoctorModel.findOne({contact});
        const errMsg = 'User does not exist or password is wrong';
        if(!doctor){
            return res.status(200)
               .json({message:errMsg,success:false});

        }
        

        const isPassEqual = await bcrypt.compare(password,doctor.password);
        if(!isPassEqual){
            return res.status(200)
               .json({message:errMsg,success:false});
        }

        const jwtToken =  jwt.sign(
            {contact:doctor.contact},
            process.env.JWT_SECRET,
            { expiresIn : '20m'}
        ) 

        res.status(200)
            .json({message : "login successfull",
                success:true,
                token:jwtToken,
                name:doctor.name,
            })

    } catch (err){

        res.status(500)
          .json({
               message:"Internal Server error please try again after some time",
               success: false
          })
    }
}



























export const addMedicines = async(req,res) =>{

  try {

      const {name,dosageForm,strength,brand,quantity} = req.body;

         const medicine = new medicineModel({
          name,
          dosageForm,
          strength,
          brand,
          quantity
        });

        medicine.pharmacy = req.user.code;

        await medicine.save();



        res.status(201)
            .json({message : "Medicine added successfully",
                success:true,
                data:medicine
            })
    
  } catch (error) {


    res.status(500)
          .json({
               message:"Internal Server error please try again after some time",
               success: false
          })

  }





  

}



























// Add a new pharmacy (with medicines)
export const addPharmacy = async (req, res) => {
  try {
    const { name, village, contact, medicines,password } = req.body;


    let registrationCode;
    let exists;
    do {
      registrationCode = generatePharmacyCode();
      exists = await PharmacyModel.findOne({ registrationCode });
    } while (exists);

    // check if pharmacy already exists in same village with same name
    // const existingPharmacy = await PharmacyModel.findOne({ name, village });
    // if (existingPharmacy) {
    //   return res.status(200).json({
    //     message: "Pharmacy already exists",
    //     success: false
    //   });
    // }

    // generate unique code


    // create pharmacy
    const pharmacy = new PharmacyModel({
      name,
      village,
      contact,
      registrationCode,
      password, // assign generated code
      medicines,
      
    });
    pharmacy.password = await bcrypt.hash(password,10);

    await pharmacy.save();

    res.status(201).json({
      message: "Pharmacy added successfully",
      success: true,
      data: pharmacy
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Internal Server Error. Please try again later.",
      success: false
    });
  }
};


export const pharmacyLogin = async(req,res)=>{

    try{
        const {registrationCode,password}  = req.body;
        const user = await PharmacyModel.findOne({registrationCode});
        const errMsg = 'User does not exist or password is wrong';
        if(!user){
            return res.status(200)
               .json({message:errMsg,success:false});

        }

        const isPassEqual = await bcrypt.compare(password,user.password);
        if(!isPassEqual){
            return res.status(200)
               .json({message:errMsg,success:false});
        }

        const jwtToken =  jwt.sign(
            {code:user.registrationCode},
            process.env.JWT_SECRET,
            { expiresIn : '20m'}
        ) 

        res.status(200)
            .json({message : "login successfull",
                success:true,
                token:jwtToken,
            })
    } catch (err){

        res.status(500)
          .json({
               message:"Internal Server error please try again after some time",
               success: false
          })
    }

}


export const showPharmacy = async(req,res)=>{

  try {

    //  const user = await PharmacyModel.findById(req.user._id);
     const allPharmacy = await PharmacyModel.find({village : req.user.village});

          res.status(201)
            .json({message : "The process was fully successfull",
                success:true,
                allPharmacy:allPharmacy
            })
            
  } catch (error) {
    console.log(error);
    res.status(500)
          .json({
            message:"Internal Server Error",
            success:false
          })
    
  }


}




export const appointment = async(req,res) =>{

  try {

      const {appointmentDate, timeSlot, reason, videoCallLink, status, meetingStatus,Department} = req.body;

         const appo = new AppointmentModel({

          appointmentDate, timeSlot, reason, videoCallLink, status, meetingStatus,Department

        });


        await appo.save();

        res.status(201)
            .json({message : "Medicine added successfully",
                success:true,
                data:appo
            })
    
  } catch (error) {


    res.status(500)
          .json({
               message:"Internal Server error please try again after some time",
               success: false
          })

  }
  
}











export const getAppointment = async(req,res)=>{

  try {

     const appo = await AppointmentModel.find();
          res.status(201)
            .json({message : "The process was fully successfull",
                success:true,
                appointment:appo
                
            })
            
  } catch (error) {
    console.log(error);
    res.status(500)
          .json({
            message:"Internal Server Error",
            success:false
          })
    
  }


}






// Save ratings
export const saveRating = async (req, res) => {
  try {
    const {
      qualityOfCall,
      qualityOfDoctor,
      satisfactionWithDoctor,
      aiSymptomChecker,
      qualityOfMedicine,
      pharmacyRating,
      comment
    } = req.body;

    // Create new rating document
    const rating = new RatingModel({
      qualityOfCall,
      qualityOfDoctor,
      satisfactionWithDoctor,
      aiSymptomChecker,
      qualityOfMedicine,
      pharmacyRating,
      comment
    });

    await rating.save();

    res.status(201).json({ success: true, message: "Rating saved successfully", data: rating });
  } catch (error) {
    console.error("Error saving rating:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};







export const getRatings = async(req,res)=>{

  try {

     const feed= await RatingModel.find();
          res.status(201)
            .json({message : "The process was fully successfull",
                success:true,
                feed:feed
                
            })

            console.log(feed);
            
  } catch (error) {
    console.log(error);
    res.status(500)
          .json({
            message:"Internal Server Error",
            success:false
          })
    
  }


}
