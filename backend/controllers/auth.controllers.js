import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import genToken from "../config/token.js";

//signUp Logic
export const signUp = async (req, res) => {
  try {
    const { userName, email, password } = req.body;
    const chechUserByUserName = await User.findOne({ userName });

    // check username exist or not
    if (chechUserByUserName) {
      return res.status(400).json({ message: "UserName already exist" });
    }

    // check email exist or not
    const checkUserByEmail = await User.findOne({ email });
    if (checkUserByEmail) {
      return res.status(400).json({ message: "Email already exist" });
    }

    // check password must be 6 characters or not
    // Doubt how can we use .length here ? Ans :- Because pass is string and string has .length method
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be of 6 characters" });
    }

    // Password Hash here
    const hashedPassword = await bcrypt.hash(password, 10);

    // Creating user
    // With create method we dont use new keyword , because create done that internally
    const user = await User.create({
      userName,
      email,
      password: hashedPassword,
    });

    // Token Generate by gentekon function
    // user upper create ho gya toh mongo ek id deta he usko access karenge . and id _id me rehta he
    const token = await genToken(user._id);

    // send jwt into cookie
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "Strict",
      secure: false,
    });

    return res.status(201).json(user);
  } catch (error) {
    return res.status(500).json({ message: `singup error ${error}` }); // send error
  }
};

//Login Logic
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const checkUserByEmail = await User.findOne({ email }); // this function resturns a full document
    // check mail present or not if not present , user not registered
    if (!checkUserByEmail) {
      return res.status(400).json({ message: "User not registered" });
    }

    // Compare current and DB store password
    const isMatch = await bcrypt.compare(password, checkUserByEmail.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid Password" });
    }

    // Token Generate by gentekon function
    // user upper create ho gya toh mongo ek id deta he usko access karenge . and id _id me rehta he
    const token = await genToken(checkUserByEmail._id);

    // send jwt into cookie
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "Strict",
      secure: false,
    });

    return res.status(200).json(checkUserByEmail);
  } catch (error) {
    return res.status(500).json({ message: `Login  error 5${error}` }); // send error
  }
};

//logOut logic
export const logout = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "Logout successfully" });
    // console.log("Logout");
  } catch (error) {
    return res.status(500).json({ message: `Logout  error ${error}` });
  }
};
