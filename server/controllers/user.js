import { compare } from "bcrypt";
import { NEW_REQUEST, REFETCH_CHATS } from "../constants/events.js";
import { TryCatch } from "../middlewares/error.js";
import { Chat } from "../models/chat.js";
import { Request } from "../models/request.js";
import { User } from "../models/user.js";
import { cookieOption, emitEvent, sendToken } from "../utils/features.js";
import { ErrorHandler } from "../utils/utilities.js";
import { getOtherMember } from "../lib/HELPER.js";

//create a new user and save it to database and save in token cookie
const newUser = TryCatch(async (req, res, next) => {

    const { name, username, password, bio } = req.body;


    const file = req.file
    if (!file) return next(new ErrorHandler("Please upload avatar"));


    // console.log(req.body);

    const avatar = {
        public_id: "Sdssk",
        url: "asdfasdfa",
    };

    const user = await User.create({
        name,
        bio,
        username,
        password,
        avatar
    });
    // res.status(201).json({message: "User created successfully"});
    sendToken(res, user, 201, "user created")
})
// Login user and save token in cookies
const login = TryCatch(async (req, res, next) => {
    const { username, password } = req.body;

    const user = await User.findOne({ username }).
        select("+password");
    if (!user) return next(new ErrorHandler("Invalid Username", 404));

    const isMatch = await compare(password, user.password);

    if (!isMatch) return next(new ErrorHandler("Invalid password", 404));

    sendToken(res, user, 200, `welcome back ${user.name} `)
})

const getMyProfile = TryCatch(async (req, res, next) => {

    const user = await User.findById(req.user);
    if (!user) return next(new ErrorHandler("User not found", 404));

    res.status(200).json({
        success: true,
        // data: req.user,
        user,
    })
});

const logout = TryCatch(async (req, res) => {

    return res.status(200).cookie("chattu-token", "", { ...cookieOption, maxAge: 0 }).json({
        success: true,
        // data: req.user,
        message: "Logged out successfully",
    })
});

const searchUser = TryCatch(async (req, res) => {

    const { name = "" } = req.query;

    // finding all my chats
    const myChats = await Chat.find({ groupChat: false, members: req.user });

    //extracting All users from my chats means friends or people i have chatted with
    const allUsersFromMyChat = myChats.map((chat) => chat.members).flat();

    //fnding all users except me and my friends
    const allUsersExceptMeAndFriends = await User.find({
        _id: { $nin: allUsersFromMyChat },
        name: { $regex: name, $options: "i" },
    });
    //modifying the response
    const users = allUsersExceptMeAndFriends.map(({ _id, name, avatar }) => ({
        _id,
        name,
        avatar: avatar.url,
    }))

    return res
        .status(200).json({
            success: true,
            users,
        })
});

const sendFriendRequest = TryCatch(async (req, res, next) => {

    const { userId } = req.body;

    const request = await Request.findOne({
        $or: [
            { sender: req.user, receiver: userId },
            { sender: userId, receiver: req.user },
        ],
    });

    if (request) return next(new ErrorHandler("Request already sent", 400));

    await Request.create({
        sender: req.user,
        receiver: userId,
    });
    emitEvent(req, NEW_REQUEST, [userId]);

    return res.status(200).json({
        success: true,
        message: "Friend Request sent",
    })
});

const acceptFriendRequest = TryCatch(async (req, res, next) => {

    const { requestId, accept } = req.body;

    const request = await Request.findById(requestId)
        .populate("sender", "name")
        .populate("receiver", "name");


    if (!request) return next(new ErrorHandler("Request not found", 404));

    if (request.receiver._id.toString() !== req.user.toString())
        return next(new ErrorHandler("You are not authorized to this request", 401));


    if (!accept) {
        await request.deleteOne();
        return res.status(200).json({
            success: true,
            message: "Friend Request Rejected",
        })
    }

    const members = [request.sender._id, request.receiver._id];

    await Promise.all([
        Chat.create({
            members,
            name: `${request.sender.name} and ${request.receiver.name}`,
        }),
        request.deleteOne(),
    ]);
    emitEvent(req, REFETCH_CHATS, members)
    return res.status(200).json({
        success: true,
        message: "Friend Request accepted ",
        sender: request.sender._id,
    })
});

const getMyNotifications = TryCatch(async (req, res) => {
    const requests = await Request.find({ receiver: req.user }).populate(
        "sender",
        "name avatar"
    );
    const allRequests = requests.map(({ _id, sender }) => ({
        _id, sender: {
            _id: sender._id,
            name: sender.name,
            avatar: sender.avatar.url,
        }
    }));

    return res.status(200).json({
        success: true,
        allRequests,
    });
});

const getMyFriends = TryCatch(async (req, res) => {

    const chatId = req.query.chatId;

    const chats = await Chat.find({
        members: req.user,
        groupChat: false
    }).populate("members", "name avatar");

    const friends = chats.map(({ members }) => {
        const otherUser = getOtherMember(members, req.user)

        return {
            _id: otherUser._id,
            name: otherUser.name,
            avatar: otherUser.avatar.url,
        };
    });
    if (chatId) {

        const chat = await Chat.findById(chatId);

        const availabeFriends = friends.filter(
            (friend) => !chat.members.includes(friend._id)
        );
        return res.status(200).json({
            success: true,
            friends: availabeFriends,
        });
    } else {
        return res.status(200).json({
            success: true,
            friends,
        })
    }
});

export {
    acceptFriendRequest,
    getMyProfile,
    login,
    logout,
    newUser,
    searchUser,
    sendFriendRequest,
    getMyNotifications,
    getMyFriends
};



// start at 4.52.42
