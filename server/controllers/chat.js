import { TryCatch } from "../middlewares/error.js";
import { ErrorHandler } from "../utils/utilities.js";
import { Chat } from "../models/chat.js";
import { emitEvent } from "../utils/features.js";
import { ALERT, REFETCH_CHATS } from "../constants/events.js";
import { getOtherMember } from "../lib/HELPER.js";

const newGroupChat = TryCatch(async(req, res, next) => {
     const {name, members} = req.body;

     if(members.length < 2) return next(new ErrorHandler("Group chat must have atleast 3 members", 400));


const allMembers = [...members, req.user];

await Chat.create({
    name,
    groupChat: true,
    creator: req.user,
    members: allMembers
});

emitEvent(req, ALERT, allMembers, `Welcome to ${name} group`);

emitEvent(req, REFETCH_CHATS,members);

return res.status(201).json({
    success: true,
    message: "Group Created",
})

});


const getMyChats = TryCatch(async(req, res, next) => {
const chats = await Chat.find({members: req.user}).populate(
    "members", "name, avatar"
);const newGroupChat = TryCatch(async(req, res, next) => {
    const { name, members } = req.body;

    if (members.length < 2) {
        return next(new ErrorHandler("Group chat must have at least 3 members", 400));
    }

    const allMembers = [...members, req.user];

    const chat = await Chat.create({
        name,
        groupChat: true,
        creator: req.user,
        members: allMembers
    });

    emitEvent(req, ALERT, allMembers, `Welcome to ${name} group`);

    emitEvent(req, REFETCH_CHATS, members);

    return res.status(201).json({
        success: true,
        message: "Group Created",
        chat: {
            _id: chat._id,
            name: chat.name,
            groupChat: chat.groupChat,
            members: chat.members,
            lastMessage: chat.lastMessage
        }
    });
});

const getMyChats = TryCatch(async(req, res, next) => {
    const chats = await Chat.find({ members: req.user }).populate(
        "members", "name, avatar"
    );

    const transformedChats = chats.map((chat) => {
        return {
            _id: chat._id,
            name: chat.name,
            groupChat: chat.groupChat,
            members: chat.members,
            lastMessage: chat.lastMessage
        }
    });

    return res.status(200).json({
        success: true,
        chats: transformedChats
    });
});

const transformedChats = chats.map(({_id, name,members,groupChat}) => {
    const otherMember = getOtherMember(members, req.user);

    return {
      _id,
      groupChat,
      avatar: groupChat
        ? members.slice(0, 3).map(({ avatar }) => avatar.url)
        : [otherMember.avatar.url],
      name: groupChat ? name : otherMember.name,
        members:members,
        // lastMessage: chat.lastMessage
    }
})

return res.status(200).json({
   success: true,
   chat: transformedChats
})

})

export {newGroupChat, getMyChats}

//2.07.48(tommorow seeders)