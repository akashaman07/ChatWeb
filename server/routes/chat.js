import express from "express";
import { isAuthenticated } from "../middlewares/auth.js";
import { addMembers, getMyChats, getMyGroups, newGroupChat } from "../controllers/chat.js";

const app = express.Router(); //Router ke help se hum mini app bana sakte h


//After here user must be logged in to access the route

app.use(isAuthenticated);


app.post("/new", newGroupChat);

app.get("/my", getMyChats);

app.get("/my/groups", getMyGroups);

app.put("/addmembers", addMembers);

export default app;