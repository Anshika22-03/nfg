import express from 'express'
import { UserLogin, UserSignup } from '../controllers/AuthControllers.js';
import { addPharmacy,pharmacyLogin } from '../controllers/AuthControllers.js';
import { verifyToken } from '../middlewares/verifyToken.js';
import { addMedicines } from '../controllers/AuthControllers.js';
import { verifyTokenNew } from '../middlewares/verifyTokennew.js';
import { showPharmacy } from '../controllers/AuthControllers.js';
import { DoctorLogin } from '../controllers/AuthControllers.js';
import { DoctorSignup } from '../controllers/AuthControllers.js';
import { appointment } from '../controllers/AuthControllers.js';
import { getAppointment } from '../controllers/AuthControllers.js';
import { saveRating } from '../controllers/AuthControllers.js';
import { getRatings } from '../controllers/AuthControllers.js';



const router = express.Router();

router.post('/addPharmacy',addPharmacy);
router.post('/signup',UserSignup);
router.post('/login',UserLogin);
router.post('/pharmacyLogin',pharmacyLogin);
router.get('/showPharmacy',verifyTokenNew,showPharmacy);
router.post('/addMedicine',verifyTokenNew,addMedicines);
router.post('/DoctorLogin',DoctorLogin);
router.post('/DoctorSignup',DoctorSignup);
router.post('/appointment',appointment);
router.get('/getAppointment',getAppointment);
router.post('/rating',saveRating);
router.get('/getRating',getRatings);



export default router;