import express from 'express';
import { connectDB } from './utils/features.js';
import dotenv from "dotenv";
import { errorMiddleware } from "./middlewares/error.js";
import cookieParser from "cookie-parser";

import userRoute from './routes/user.js'
import chatRoute from "./routes/chat.js";
import adminRoute from "./routes/admin.js";

dotenv.config({
    path:"./.env",
});
const mongoURI = process.env.MONGO_URI;
const port = process.env.PORT ||3000;
export const adminSecretKey = process.env.ADMIN_SECRET_KEY||"afasdcafavaf";


connectDB(mongoURI);

//seeder

const app = express();

//using middleware
app.use(express.json());
app.use(cookieParser());

app.use('/user',userRoute);
app.use('/chat',chatRoute);
app.use('/admin', adminRoute);


app.get('/', (req,res) => {
    res.send('Hello World')
})

app.use(errorMiddleware)

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
})

//start from 1.09.20
