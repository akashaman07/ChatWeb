import { compare } from "bcrypt";
import { User } from "../models/user.js";
import { sendToken } from "../utils/features.js";
import { TryCatch } from "../middlewares/error.js";
import { ErrorHandler } from "../utils/utilities.js";
import { cookieOption } from "../utils/features.js";

//create a new user and save it to database and save in token cookie
const newUser = async (req, res) => {

    const { name, username, password, bio } = req.body;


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
};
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

const  getMyProfile = TryCatch(async (req, res) => {

    const user = await User.findById(req.user);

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

    const {name} = req.query;
    

    return res
    .status(200).json({
        success: true,
        message: name,
    })
});

export { login, newUser, getMyProfile, logout, searchUser };