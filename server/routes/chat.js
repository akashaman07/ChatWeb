import express from "express";
import { isAuthenticated } from "../middlewares/auth.js";
import { getMyChats, newGroupChat } from "../controllers/chat.js";

const app = express.Router(); //Router ke help se hum mini app bana sakte h


//After here user must be logged in to access the route

app.use(isAuthenticated);


app.post("/new", newGroupChat);

app.get("/my", getMyChats);

export default app;