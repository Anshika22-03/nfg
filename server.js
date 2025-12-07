import express from "express";
import './models/db.js'
import router from './routes/AuthRouter.js'
import cors from "cors"



const app = express();
const port = 5000;
app.use(express.json());

app.use('/api',router);

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
