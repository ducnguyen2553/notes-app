const jwt = require("jsonwebtoken");
const User = require("../models/user.model.js")

const SignUp = async (req, res) => {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
        return res.status(400).json({
            error: true,
            message: "All fields are required!"
        })
    }


    const isUser = await User.findOne({ email: email });

    if (isUser) {
        return res.json({
            error: true,
            message: "User already exist"
        });
    };

    const user = new User({
        fullName,
        email,
        password
    });

    await user.save();

    const accessToken = jwt.sign({ user }, process.env.ACCESS_TOKEN_SECRET, {
        expiresIn: "3d"
    });

    return res.json({
        error: false,
        user,
        accessToken,
        message: "Registration Successful",
    })
};

const Login = async (req, res) => {
    const { email, password } = req.body;

    if (!email) {
        return res.status(400).json({ message: "Email is required!" });
    }

    if (!password) {
        return res.status(400).json({ message: "Password is required!" });
    }

    const userInfo = await User.findOne({ email: email });

    if (!userInfo) {
        return res.status(400).json({ message: "User not found!" })
    }

    if (userInfo.email == email && userInfo.password == password) {
        const user = { user: userInfo };
        const accessToken = jwt.sign({ user }, process.env.ACCESS_TOKEN_SECRET, {
            expiresIn: "6d",
        });
        return res.json({
            error: false,
            message: "Login SuccessFul",
            user,
            accessToken,
        });
    } else {
        return res.status(400).json({
            error: true,
            message: "Invalid Credentials",
        })
    }
}

//get all users
const GetUsers = async (req, res) => {
    const users = await User.find();
    res.status(200).json({
        data: users,
        message: users ? true : false
    });
}

const GetUser = async (req, res) => {
    const userId = req.user.user._id;
    
    const isUser = await User.findById(userId)

    // console.log(isUser);
    if (!isUser) {
        return res.status(404).json({ error: true, message: "User not found!" });
    }

    return res.json({
        user: {
            _id: isUser._id,
            fullName: isUser.fullName,
            email: isUser.email,
            createdAt: isUser.createdAt
        },
        message: "Welcome!!"
    })
}

module.exports = {
    SignUp,
    GetUsers,
    Login,
    GetUser
}