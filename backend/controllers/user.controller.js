import uploadOnCloudinary from "../config/cloudinary.js";
import User from "../models/user.model.js";

export const getCurrUser = async (req, res) => {
  try {
    let userId = req.userId;
    let user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    return res.status(200).json(user);
  } catch (error) {
    return res.status(400).json({ message: `User Error ${error}` });
  }
};
export const editProfile = async (req, res) => {
  try {
    let { name } = req.body;
    let image;

    if (req.file) {
      image = await uploadOnCloudinary(req.file.path); // cloud pe img upload ho rhi and us uploaded img ka secure url mil jayega
    }

    let user = await User.findByIdAndUpdate(
      req.userId,
      {
        // id ki help se user find kia and update kr dia
        name,
        image,
      },
      { new: true },
    );

    if (!user) {
      return res.status(400).json({ message: "user not found" });
    }
    return res.status(200).json(user);
  } catch (error) {
    return res.status(400).json({ message: `Profile Error ${error}` });
  }
};

// Other users laane ke liye controllers DB se

export const getOtherUsers = async (req, res) => {
  try {
    let users = await User.find({ _id: { $ne: req.userId } }).select(
      "-password",
    );

    return res.status(200).json(users);
    // console.log(users);
  } catch (error) {
    return res.status(500).json({ messgae: `Get other users error ${error}` });
  }
};

// search bar controller
export const search = async (req, res) => {
  try {
    let { query } = req.query;
    if (!query) {
      return res.status(400).json({ message: "query is req" });
    }
    let users = await User.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { userName: { $regex: query, $options: "i" } },
      ],
    });
    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ message: `search user error , ${error}` });
  }
};
