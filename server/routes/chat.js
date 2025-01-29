import express from "express";
import { isAuthenticated } from "../middlewares/auth.js";
import { addMembers, getChatDetails, getMyChats, getMyGroups, leaveGroup, newGroupChat, removeMember, sendAttachments, renameGroup, deleteChat, getMessages } from "../controllers/chat.js";
import { attachmentMulter } from "../middlewares/multer.js";

const app = express.Router(); //Router ke help se hum mini app bana sakte h


//After here user must be logged in to access the route

app.use(isAuthenticated);


app.post("/new", newGroupChat);

app.get("/my", getMyChats);

app.get("/my/groups", getMyGroups);

app.put("/addmembers", addMembers);

app.put("/removemember", removeMember);

app.delete("/leave/:id", leaveGroup);

//send Attachments
app.post("/message", attachmentMulter, sendAttachments);
//get Messages
app.get("/message/:id", getMessages);

//get Chat details, rename delete
app.route("/:id").get(getChatDetails).put(renameGroup).delete(deleteChat);

export default app;