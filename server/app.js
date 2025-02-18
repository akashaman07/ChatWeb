import express from 'express';
import { connectDB } from './utils/features.js';
import dotenv from "dotenv";
import { errorMiddleware } from "./middlewares/error.js";
import cookieParser from "cookie-parser";
import { Server } from "socket.io";
import { createServer } from "http";
import { v4 as uuid } from "uuid";

import userRoute from './routes/user.js'
import chatRoute from "./routes/chat.js";
import adminRoute from "./routes/admin.js";
import { NEW_MESSAGE } from './constants/events.js';

dotenv.config({
    path:"./.env",
});
const mongoURI = process.env.MONGO_URI;
const port = process.env.PORT ||3000;
const envMode = process.env.NODE_ENV.trim() || "PRODUCTION";
const adminSecretKey = process.env.ADMIN_SECRET_KEY||"afasdcafavaf";


connectDB(mongoURI);

//seeder

const app = express();
const server = createServer(app);
const io = new Server(server, {});

//using middleware
app.use(express.json());
app.use(cookieParser());

app.use('/user',userRoute);
app.use('/chat',chatRoute);
app.use('/admin', adminRoute);


app.get('/', (req,res) => {
    res.send('Hello World')
})

io.on("connection", (socket) => {
    console.log("User connected", socket.id);
    
    socket.on(NEW_MESSAGE, async({chatId, members, message})=>{
        const messageForRealTime = {
            content: message,
            _id:uuid(),
            // sender:{
            //     _id:
            // } 6:35:47
        }
        console.log("New Message", data);  
    })

    socket.on("disconnect", () => {
        console.log("User Disconneced");
    });
})

app.use(errorMiddleware)

// app.listen(port, () => {
//     console.log(`Server running on port ${port} in ${envMode} mode`);
// })
//AS WE ARE USING SOCKETIO AND CREATED A SERVER SO NO APP.LISTEN WILL BE USED NOW 
server.listen(port, () => {
    console.log(`Server running on port ${port} in ${envMode} mode`);
})

//start from 1.09.20
export {
    envMode,adminSecretKey
}
