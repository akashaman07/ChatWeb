import express from "express";
import { isAuthenticated } from "../middlewares/auth.js";
import { addMembers, getChatDetails, getMyChats, getMyGroups, leaveGroup, newGroupChat, removeMember, sendAttachments, renameGroup, deleteChat, getMessages } from "../controllers/chat.js";
import { attachmentMulter } from "../middlewares/multer.js";
import { addMemberValidator, chatIdValidator, newGroupValidator, removeMemberValidator, renameValidator, sendAttachmentsValidator, validateHandler } from "../lib/validators.js";

const app = express.Router(); //Router ke help se hum mini app bana sakte h


//After here user must be logged in to access the route

app.use(isAuthenticated);


app.post("/new",newGroupValidator(), validateHandler ,newGroupChat);

app.get("/my", addMemberValidator(), validateHandler ,getMyChats);

app.get("/my/groups", getMyGroups);

app.put("/addmembers", addMembers);

app.put("/removemember", removeMemberValidator(), validateHandler,removeMember);

app.delete("/leave/:id", chatIdValidator(), validateHandler,leaveGroup);

//send Attachments
app.post("/message",
     attachmentMulter,
     sendAttachmentsValidator(), 
     validateHandler ,
     sendAttachments
    );
//get Messages
app.get("/message/:id", chatIdValidator(),validateHandler, getMessages);

//get Chat details, rename delete

app.route("/:id").get(chatIdValidator(), validateHandler,getChatDetails)
 .put(renameValidator(), validateHandler,renameGroup)
 .delete(chatIdValidator(), validateHandler,deleteChat);

export default app;